import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    // Get the current user from the session
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get deals from database
    const { data: deals, error } = await supabaseAdmin
      .from('deals')
      .select(`
        id,
        user_id,
        property_id,
        contact_id,
        stage,
        value,
        commission,
        notes,
        expected_close_date,
        created_at,
        updated_at
      `)
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Deals fetch error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch deals' },
        { status: 500 }
      );
    }

    // Get contact information for each deal
    const transformedDeals = await Promise.all(
      deals?.map(async (deal) => {
        const { data: contact } = await supabaseAdmin
          .from('crm_contacts')
          .select('id, name, phone, email')
          .eq('id', deal.contact_id)
          .single();

        return {
          id: deal.id,
          userId: deal.user_id,
          propertyId: deal.property_id,
          contactId: deal.contact_id,
          stage: deal.stage,
          value: deal.value,
          commission: deal.commission,
          notes: deal.notes,
          expectedCloseDate: deal.expected_close_date,
          createdAt: deal.created_at,
          updatedAt: deal.updated_at,
          contact: contact ? {
            id: contact.id,
            name: contact.name,
            phone: contact.phone,
            email: contact.email
          } : null
        };
      }) || []
    );

    return NextResponse.json(transformedDeals);

  } catch (error) {
    console.error('Deals API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch deals' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get the current user from the session
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Validate required fields
    if (!body.contactId) {
      return NextResponse.json({ error: 'Contact ID is required' }, { status: 400 });
    }

    // Verify contact belongs to user
    const { data: existingContact, error: contactError } = await supabaseAdmin
      .from('crm_contacts')
      .select('id')
      .eq('id', body.contactId)
      .eq('user_id', user.id)
      .single();

    if (contactError || !existingContact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    // Create new deal
    const { data: deal, error } = await supabaseAdmin
      .from('deals')
      .insert({
        user_id: user.id,
        property_id: body.propertyId,
        contact_id: body.contactId,
        stage: body.stage || 'prospect',
        value: body.value ? parseFloat(body.value) : null,
        commission: body.commission ? parseFloat(body.commission) : null,
        notes: body.notes,
        expected_close_date: body.expectedCloseDate ? new Date(body.expectedCloseDate).toISOString() : null
      })
      .select()
      .single();

    if (error) {
      console.error('Create deal error:', error);
      return NextResponse.json(
        { error: 'Failed to create deal' },
        { status: 500 }
      );
    }

    // Get contact information
    const { data: dealContact } = await supabaseAdmin
      .from('crm_contacts')
      .select('id, name, phone, email')
      .eq('id', deal.contact_id)
      .single();

    // Transform the response
    const transformedDeal = {
      id: deal.id,
      userId: deal.user_id,
      propertyId: deal.property_id,
      contactId: deal.contact_id,
      stage: deal.stage,
      value: deal.value,
      commission: deal.commission,
      notes: deal.notes,
      expectedCloseDate: deal.expected_close_date,
      createdAt: deal.created_at,
      updatedAt: deal.updated_at,
      contact: dealContact ? {
        id: dealContact.id,
        name: dealContact.name,
        phone: dealContact.phone,
        email: dealContact.email
      } : null
    };

    return NextResponse.json(transformedDeal);

  } catch (error) {
    console.error('Create deal API error:', error);
    return NextResponse.json(
      { error: 'Failed to create deal' },
      { status: 500 }
    );
  }
}