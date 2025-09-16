import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

interface PurchaseRequest {
  credits: number
  amount: number
}

const CREDIT_PACKAGES = {
  100: 50,    // 100 credits = R50
  500: 225,   // 500 credits = R225
  1000: 400   // 1000 credits = R400
}

export async function POST(request: NextRequest) {
  try {
    const body: PurchaseRequest = await request.json()
    const { credits, amount } = body

    // Validate input
    if (!credits || !amount) {
      return NextResponse.json(
        { error: 'Credits and amount are required' },
        { status: 400 }
      )
    }

    // Validate credit package
    if (!CREDIT_PACKAGES[credits as keyof typeof CREDIT_PACKAGES]) {
      return NextResponse.json(
        { error: 'Invalid credit package' },
        { status: 400 }
      )
    }

    // Validate amount matches package price
    if (CREDIT_PACKAGES[credits as keyof typeof CREDIT_PACKAGES] !== amount) {
      return NextResponse.json(
        { error: 'Amount does not match credit package price' },
        { status: 400 }
      )
    }

    // Get authenticated user
    const supabaseServer = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value
          },
        },
      }
    )

    const { data: { user }, error: authError } = await supabaseServer.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Create transaction record (pending status initially)
    const { data: transaction, error: transactionError } = await supabaseServer
      .from('transactions')
      .insert({
        user_id: user.id,
        type: 'credit_purchase',
        amount: amount,
        credits: credits,
        status: 'pending',
        reference: `credit_purchase_${Date.now()}_${user.id.slice(-8)}`
      })
      .select()
      .single()

    if (transactionError) {
      console.error('Error creating transaction:', transactionError)
      return NextResponse.json(
        { error: 'Failed to create transaction' },
        { status: 500 }
      )
    }

    // TODO: Integrate with Yoco payment gateway
    // For now, we'll simulate a successful payment
    // In production, this would:
    // 1. Create a Yoco payment intent
    // 2. Return payment details to frontend
    // 3. Handle payment confirmation webhook
    // 4. Update transaction status and credit balance

    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update transaction status to completed
      const { error: updateTransactionError } = await supabaseServer
        .from('transactions')
        .update({ status: 'completed' })
        .eq('id', transaction.id)

      if (updateTransactionError) {
        console.error('Error updating transaction:', updateTransactionError)
        return NextResponse.json(
          { error: 'Failed to update transaction status' },
          { status: 500 }
        )
      }

      // Add credits to user balance
      const { data: currentUser, error: userFetchError } = await supabaseServer
        .from('users')
        .select('credit_balance')
        .eq('id', user.id)
        .single()

      if (userFetchError) {
        console.error('Error fetching user:', userFetchError)
        return NextResponse.json(
          { error: 'Failed to fetch user data' },
          { status: 500 }
        )
      }

      const newBalance = (currentUser?.credit_balance || 0) + credits

      const { error: balanceUpdateError } = await supabaseServer
        .from('users')
        .update({ credit_balance: newBalance })
        .eq('id', user.id)

      if (balanceUpdateError) {
        console.error('Error updating balance:', balanceUpdateError)
        return NextResponse.json(
          { error: 'Failed to update credit balance' },
          { status: 500 }
        )
      }

      // Log the credit transaction
      const { error: creditLogError } = await supabaseServer
        .from('credits')
        .insert({
          user_id: user.id,
          amount: credits,
          type: 'purchase',
          description: `Purchased ${credits} credits for R${amount}`
        })

      if (creditLogError) {
        console.error('Error logging credit transaction:', creditLogError)
        // Don't fail the entire request for logging errors
      }

      return NextResponse.json({
        success: true,
        transaction: {
          id: transaction.id,
          credits: credits,
          amount: amount,
          new_balance: newBalance,
          status: 'completed'
        },
        message: `Successfully purchased ${credits} credits`
      })

    } catch (paymentError) {
      console.error('Payment processing error:', paymentError)

      // Update transaction status to failed
      await supabaseServer
        .from('transactions')
        .update({ status: 'failed' })
        .eq('id', transaction.id)

      return NextResponse.json(
        { error: 'Payment processing failed' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Credit purchase error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET endpoint to retrieve user's transaction history
export async function GET(request: NextRequest) {
  try {
    const supabaseServer = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value
          },
        },
      }
    )

    const { data: { user }, error: authError } = await supabaseServer.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { data: transactions, error: transactionsError } = await supabaseServer
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .eq('type', 'credit_purchase')
      .order('created_at', { ascending: false })
      .limit(50)

    if (transactionsError) {
      console.error('Error fetching transactions:', transactionsError)
      return NextResponse.json(
        { error: 'Failed to fetch transaction history' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      transactions: transactions || []
    })

  } catch (error) {
    console.error('Error fetching transaction history:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}