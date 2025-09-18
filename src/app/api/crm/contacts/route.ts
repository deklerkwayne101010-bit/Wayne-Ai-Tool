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

    // Get contacts from database
    const { data: contacts, error } = await supabaseAdmin
      .from('crm_contacts')
      .select(`
        id,
        name,
        phone,
        email,
        lead_status,
        budget_min,
        budget_max,
        preferred_locations,
        notes,
        last_contacted,
        created_at,
        updated_at,
        deals (
          id,
          stage,
          value,
          expected_close_date
        )
      `)
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('CRM contacts fetch error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch contacts' },
        { status: 500 }
      );
    }

    // Transform the data to match the expected format
    const transformedContacts = contacts?.map(contact => ({
      id: contact.id,
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      leadStatus: contact.lead_status,
      budgetMin: contact.budget_min,
      budgetMax: contact.budget_max,
      preferredLocations: contact.preferred_locations,
      notes: contact.notes,
      lastContacted: contact.last_contacted,
      createdAt: contact.created_at,
      updatedAt: contact.updated_at,
      deals: contact.deals?.map(deal => ({
        id: deal.id,
        stage: deal.stage,
        value: deal.value,
        expectedCloseDate: deal.expected_close_date
      })) || []
    })) || [];

    return NextResponse.json(transformedContacts);

  } catch (error) {
    console.error('CRM contacts API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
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
    if (!body.name || !body.phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // Create new contact
    const { data: contact, error } = await supabaseAdmin
      .from('crm_contacts')
      .insert({
        user_id: user.id,
        name: body.name,
        phone: body.phone,
        email: body.email,
        lead_status: body.leadStatus || 'new',
        budget_min: body.budgetMin,
        budget_max: body.budgetMax,
        preferred_locations: body.preferredLocations,
        notes: body.notes,
        last_contacted: body.lastContacted ? new Date(body.lastContacted).toISOString() : null
      })
      .select()
      .single();

    if (error) {
      console.error('Create contact error:', error);
      return NextResponse.json(
        { error: 'Failed to create contact' },
        { status: 500 }
      );
    }

    // Transform the response
    const transformedContact = {
      id: contact.id,
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      leadStatus: contact.lead_status,
      budgetMin: contact.budget_min,
      budgetMax: contact.budget_max,
      preferredLocations: contact.preferred_locations,
      notes: contact.notes,
      lastContacted: contact.last_contacted,
      createdAt: contact.created_at,
      updatedAt: contact.updated_at
    };

    return NextResponse.json(transformedContact);

  } catch (error) {
    console.error('Create contact API error:', error);
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    );
  }
}