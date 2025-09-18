import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { supabase, supabaseAdmin } from '@/lib/supabase'
import { SupabaseUser, DatabaseUser } from '@/types'

const AUTOENHANCE_API_KEY = process.env.AUTOENHANCE_API_KEY
const AUTOENHANCE_BASE_URL = 'https://api.autoenhance.ai/v1'

// Credit costs
const ENHANCEMENT_COST = 25 // credits for basic enhancement (increased from 20 for better profit margins)
const STAGING_COST = 25 // credits for virtual staging

export async function POST(request: NextRequest) {
  try {
    let user: SupabaseUser | null = null
    let userData: DatabaseUser | null = null

    // Parse FormData
    const formData = await request.formData()
    const file = formData.get('file') as File
    const enhancementType = formData.get('enhancementType') as string
    const options = JSON.parse(formData.get('options') as string || '{}')

    if (!file || !enhancementType) {
      return NextResponse.json({
        error: 'Missing required fields: file, enhancementType'
      }, { status: 400 })
    }

    if (!['enhance', 'stage'].includes(enhancementType)) {
      return NextResponse.json({
        error: 'Invalid enhancementType. Must be "enhance" or "stage"'
      }, { status: 400 })
    }

    // Determine credit cost
    const creditCost = enhancementType === 'enhance' ? ENHANCEMENT_COST : STAGING_COST

    // Development bypass - create mock user
    if (process.env.NODE_ENV === 'development') {
      user = {
        id: 'dev-user-id',
        email: 'test@example.com'
      } as SupabaseUser
      userData = {
        credit_balance: 100
      } as DatabaseUser
    } else {
      // Get user from auth
      const authHeader = request.headers.get('authorization')
      if (!authHeader) {
        return NextResponse.json({
          error: 'No authentication token provided. Please sign in to continue.',
          code: 'NO_AUTH_TOKEN'
        }, { status: 401 })
      }

      const token = authHeader.replace('Bearer ', '')
      if (!token) {
        return NextResponse.json({
          error: 'Invalid authentication token format. Please sign in again.',
          code: 'INVALID_TOKEN_FORMAT'
        }, { status: 401 })
      }

      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(token)

      if (authError) {
        console.error('Auth error:', authError)
        return NextResponse.json({
          error: 'Authentication failed. Your session may have expired. Please sign in again.',
          code: 'AUTH_FAILED',
          details: authError.message
        }, { status: 401 })
      }

      if (!authUser) {
        return NextResponse.json({
          error: 'User not authenticated. Please sign in to continue.',
          code: 'USER_NOT_FOUND'
        }, { status: 401 })
      }

      user = authUser as SupabaseUser

      // Check user's credit balance
      const { data: userDataResult, error: userError } = await supabaseAdmin
        .from('users')
        .select('credit_balance')
        .eq('id', user.id)
        .single()

      if (userError) {
        console.error('User lookup error:', userError)
        return NextResponse.json({
          error: 'Unable to verify user account. Please try again or contact support.',
          code: 'USER_LOOKUP_FAILED'
        }, { status: 500 })
      }

      if (!userDataResult) {
        return NextResponse.json({
          error: 'User account not found. Please contact support.',
          code: 'USER_NOT_FOUND'
        }, { status: 404 })
      }

      userData = userDataResult as DatabaseUser

      if (userData.credit_balance < creditCost) {
        return NextResponse.json({
          error: `Insufficient credits. You need ${creditCost} credits for this enhancement, but only have ${userData.credit_balance} available.`,
          code: 'INSUFFICIENT_CREDITS',
          required: creditCost,
          available: userData.credit_balance
        }, { status: 402 })
      }
    }

    // Check if user is available
    if (!user) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 })
    }

    // Upload file to Supabase storage
    const fileName = `${user.id}/${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      console.error('Error uploading file:', uploadError)
      return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('photos')
      .getPublicUrl(fileName)

    // Prepare autoenhance.ai API request
    const apiPayload: Record<string, unknown> = {
      image_url: publicUrl,
    }

    if (enhancementType === 'enhance') {
      // Basic enhancement
      apiPayload.enhance = true
      if (options.brightness !== undefined) apiPayload.brightness = options.brightness
      if (options.contrast !== undefined) apiPayload.contrast = options.contrast
    } else {
      // Virtual staging
      apiPayload.stage = true
      if (options.stagingStyle) apiPayload.style = options.stagingStyle
    }

    // Call autoenhance.ai API
    const response = await axios.post(`${AUTOENHANCE_BASE_URL}/process`, apiPayload, {
      headers: {
        'Authorization': `Bearer ${AUTOENHANCE_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    const { enhanced_image_url, job_id } = response.data

    // Skip credit operations in development mode
    if (process.env.NODE_ENV !== 'development') {
      // Check if userData is available
      if (!userData) {
        return NextResponse.json({ error: 'User data not available' }, { status: 500 })
      }

      // Deduct credits from user balance
      const { error: updateError } = await supabaseAdmin
        .from('users')
        .update({
          credit_balance: userData.credit_balance - creditCost,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id)

      if (updateError) {
        console.error('Error updating credit balance:', updateError)
        return NextResponse.json({ error: 'Failed to update credits' }, { status: 500 })
      }

      // Record credit usage
      const { error: creditError } = await supabaseAdmin
        .from('credits')
        .insert({
          user_id: user.id,
          amount: -creditCost,
          type: 'usage',
          description: `AI Photo ${enhancementType === 'enhance' ? 'Enhancement' : 'Virtual Staging'}`
        })

      if (creditError) {
        console.error('Error recording credit usage:', creditError)
        // Don't fail the request if credit logging fails
      }
    }

    return NextResponse.json({
      enhancedImageUrl: enhanced_image_url,
      jobId: job_id,
      creditsUsed: creditCost,
      remainingCredits: userData ? userData.credit_balance - creditCost : 0,
      enhancementType
    })

  } catch (error: unknown) {
    console.error('Error enhancing photo:', error)

    if (error && typeof error === 'object' && 'response' in error) {
      // autoenhance.ai API error
      const axiosError = error as { response?: { data?: unknown; status?: number } }
      return NextResponse.json({
        error: 'Photo enhancement service error',
        details: axiosError.response?.data
      }, { status: axiosError.response?.status || 500 })
    }

    return NextResponse.json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}