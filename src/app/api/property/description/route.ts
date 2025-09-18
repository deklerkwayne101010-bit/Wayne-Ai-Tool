import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { supabase, supabaseAdmin } from '@/lib/supabase'
import { SupabaseUser, DatabaseUser } from '@/types'

const CREDITS_COST = 10 // Cost in credits for generating a description

export async function POST(request: NextRequest) {
  try {
    let user: SupabaseUser | null = null
    let userData: DatabaseUser | null = null

    // Development bypass - create mock user
    if (process.env.NODE_ENV === 'development') {
      user = {
        id: 'dev-user-id',
        email: 'test@example.com'
      }
      userData = {
        credit_balance: 100
      }
    } else {
      // Get user from auth
      const authHeader = request.headers.get('authorization')
      if (!authHeader) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const token = authHeader.replace('Bearer ', '')
      const isDev = (process.env.NODE_ENV as string) === 'development'
      const { data: { user: authUser }, error: authError } = isDev
        ? { data: { user: user }, error: null }
        : await supabase.auth.getUser(token)

      if (authError || !authUser) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      user = authUser

      // Check user's credit balance
      const { data: userDataResult, error: userError } = await supabaseAdmin
        .from('users')
        .select('credit_balance')
        .eq('id', user.id)
        .single()

      if (userError || !userDataResult) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      userData = userDataResult

      if (userData.credit_balance < CREDITS_COST) {
        return NextResponse.json({
          error: 'Insufficient credits',
          required: CREDITS_COST,
          available: userData.credit_balance
        }, { status: 402 })
      }
    }

    // Parse request body
    const body = await request.json()
    const {
      propertyType,
      location,
      bedrooms,
      bathrooms,
      squareFeet,
      price,
      yearBuilt,
      lotSize,
      garageSpaces,
      neighborhoodSchools,
      neighborhoodTransport,
      neighborhoodAmenities,
      amenities,
      architecturalStyles,
      propertyFeatures,
      targetAudience,
      marketingPreferences
    } = body

    // All fields are now optional - no validation required

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-placeholder-key-1234567890' || process.env.OPENAI_API_KEY === 'your_openai_api_key_here' || process.env.OPENAI_API_KEY.startsWith('your_')) {
      // In development, return a mock response
      if (process.env.NODE_ENV === 'development') {
        const mockDescription = `Welcome to this beautiful property! This stunning ${propertyType || 'home'} offers modern living with excellent amenities. Located in the heart of ${location || 'a desirable neighborhood'}, this property provides the perfect blend of comfort and convenience. With ${bedrooms || 'spacious'} bedrooms and ${bathrooms || 'well-appointed'} bathrooms, there's plenty of room for the whole family to enjoy. The property features ${propertyFeatures?.join(', ') || 'quality finishes'} and is situated in an area with ${neighborhoodAmenities?.join(', ') || 'excellent amenities'}. This is a fantastic opportunity to own a piece of your dream home.`

        return NextResponse.json({
          description: mockDescription,
          creditsUsed: CREDITS_COST,
          remainingCredits: userData.credit_balance - CREDITS_COST
        })
      } else {
        return NextResponse.json({
          error: 'OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.'
        }, { status: 400 })
      }
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    // Create comprehensive SEO-optimized prompt for OpenAI
    const prompt = `You are a professional real estate copywriter specializing in creating compelling, SEO-optimized property descriptions for Property24 listings. Generate an amazing property description that will rank well in search results and attract serious buyers.

PROPERTY DETAILS:
- Type: ${propertyType || 'House'}
- Location: ${location || 'Prime location'}
- Bedrooms: ${bedrooms || 'Not specified'}
- Bathrooms: ${bathrooms || 'Not specified'}
- Square Feet: ${squareFeet || 'Not specified'}
- Price: ${price ? `R${price.toLocaleString()}` : 'Price upon request'}
- Year Built: ${yearBuilt || 'Not specified'}
- Lot Size: ${lotSize ? `${lotSize} sq ft` : 'Not specified'}
- Garage Spaces: ${garageSpaces || 'Not specified'}

NEIGHBORHOOD INFORMATION:
- Schools: ${neighborhoodSchools || 'Not specified'}
- Transportation: ${neighborhoodTransport || 'Not specified'}
- Nearby Amenities: ${neighborhoodAmenities || 'Not specified'}

FEATURES & AMENITIES:
- Property Features: ${propertyFeatures?.join(', ') || 'Not specified'}
- Amenities: ${amenities?.join(', ') || 'Not specified'}
- Architectural Styles: ${architecturalStyles?.join(', ') || 'Not specified'}

TARGET AUDIENCE: ${targetAudience?.join(', ') || 'General buyers'}

MARKETING PREFERENCES: ${marketingPreferences?.join(', ') || 'Standard marketing approach'}

INSTRUCTIONS FOR THE DESCRIPTION:
1. **SEO OPTIMIZATION**: Naturally incorporate relevant keywords like "${propertyType || 'property'} for sale${location ? ` in ${location}` : ''}", "${bedrooms ? `${bedrooms} bedroom ` : ''}${propertyType || 'property'}", "luxury ${propertyType || 'property'}", etc. Include location-specific terms and property features as keywords.

2. **COMPELLING NARRATIVE**: Create an engaging story that highlights the lifestyle benefits and emotional appeal of the property.

3. **FEATURE HIGHLIGHTING**: Based on marketing preferences, emphasize:
   - If "Highlight Luxury Features" selected: Focus on premium finishes, high-end amenities, and exclusive aspects
   - If "Emphasize Location" selected: Stress neighborhood benefits, proximity to amenities, and location advantages
   - If "Focus on Family-friendly Aspects" selected: Highlight space for children, safety features, and family-oriented amenities
   - If "Stress Investment Potential" selected: Include rental yields, appreciation potential, and market data
   - If "Showcase Modern Amenities" selected: Emphasize contemporary features and smart home technology
   - If "Highlight Energy Efficiency" selected: Focus on sustainable features and cost savings
   - If "Emphasize Space and Layout" selected: Describe flow, functionality, and spaciousness
   - If "Focus on Community Benefits" selected: Highlight neighborhood community and lifestyle

4. **TARGET AUDIENCE CUSTOMIZATION**:
   - For "Families": Emphasize space, safety, schools, and family-friendly features
   - For "Young Professionals": Highlight modern design, low maintenance, and urban convenience
   - For "Retirees": Focus on accessibility, low maintenance, and peaceful surroundings
   - For "Investors": Include ROI potential, rental income, and market appreciation
   - For "First-time Buyers": Stress affordability, move-in ready condition, and future value
   - For "Luxury Buyers": Showcase exclusivity, premium features, and status
   - For "Empty Nesters": Highlight low maintenance, modern amenities, and social opportunities

5. **PROFESSIONAL STRUCTURE**:
   - Start with a compelling hook that captures attention
   - Describe the property's key features and benefits
   - Highlight location and neighborhood advantages
   - Include lifestyle and community benefits
   - End with a strong call-to-action encouraging viewings

6. **LENGTH & TONE**: 200-300 words. Professional yet approachable tone. Use active voice and sensory language.

7. **FORMATTING**: Write in paragraph form suitable for Property24 listings. Include natural line breaks for readability.

Make this description irresistible to the target audience and optimized for search engines while maintaining authenticity and professionalism.`

    // Generate description using OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a professional real estate copywriter specializing in creating compelling property descriptions.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    const generatedDescription = completion.choices[0]?.message?.content?.trim()

    if (!generatedDescription) {
      return NextResponse.json({ error: 'Failed to generate description' }, { status: 500 })
    }

    // Skip credit operations in development mode
    if (process.env.NODE_ENV !== 'development') {
      // Deduct credits from user balance
      const { error: updateError } = await supabaseAdmin
        .from('users')
        .update({
          credit_balance: userData.credit_balance - CREDITS_COST,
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
          amount: -CREDITS_COST,
          type: 'usage',
          description: 'AI Property Description Generation'
        })

      if (creditError) {
        console.error('Error recording credit usage:', creditError)
        // Don't fail the request if credit logging fails
      }
    }

    return NextResponse.json({
      description: generatedDescription,
      creditsUsed: CREDITS_COST,
      remainingCredits: userData.credit_balance - CREDITS_COST
    })

  } catch (error) {
    console.error('Error generating property description:', error)
    return NextResponse.json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}