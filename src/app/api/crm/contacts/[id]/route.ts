import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: contactId } = await params;

    // Get contact from database
    const { data: contact, error } = await supabaseAdmin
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
      .eq('id', contactId)
      .eq('user_id', user.id)
      .single();

    if (error || !contact) {
      console.error('Get contact error:', error);
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    // Transform the data to match the expected format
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
      updatedAt: contact.updated_at,
      deals: contact.deals?.map(deal => ({
        id: deal.id,
        stage: deal.stage,
        value: deal.value,
        expectedCloseDate: deal.expected_close_date
      })) || []
    };

    return NextResponse.json(transformedContact);

  } catch (error) {
    console.error('Get contact API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contact' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: contactId } = await params;
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // Verify contact exists and belongs to user
    const { data: existingContact, error: fetchError } = await supabaseAdmin
      .from('crm_contacts')
      .select('id')
      .eq('id', contactId)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingContact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    // Update contact
    const { data: updatedContact, error } = await supabaseAdmin
      .from('crm_contacts')
      .update({
        name: body.name,
        phone: body.phone,
        email: body.email,
        lead_status: body.leadStatus || 'new',
        budget_min: body.budgetMin,
        budget_max: body.budgetMax,
        preferred_locations: body.preferredLocations,
        notes: body.notes,
        last_contacted: body.lastContacted ? new Date(body.lastContacted).toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', contactId)
      .eq('user_id', user.id)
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
      .single();

    if (error) {
      console.error('Update contact error:', error);
      return NextResponse.json(
        { error: 'Failed to update contact' },
        { status: 500 }
      );
    }

    // Transform the response
    const transformedContact = {
      id: updatedContact.id,
      name: updatedContact.name,
      phone: updatedContact.phone,
      email: updatedContact.email,
      leadStatus: updatedContact.lead_status,
      budgetMin: updatedContact.budget_min,
      budgetMax: updatedContact.budget_max,
      preferredLocations: updatedContact.preferred_locations,
      notes: updatedContact.notes,
      lastContacted: updatedContact.last_contacted,
      createdAt: updatedContact.created_at,
      updatedAt: updatedContact.updated_at,
      deals: updatedContact.deals?.map(deal => ({
        id: deal.id,
        stage: deal.stage,
        value: deal.value,
        expectedCloseDate: deal.expected_close_date
      })) || []
    };

    return NextResponse.json(transformedContact);

  } catch (error) {
    console.error('Update contact API error:', error);
    return NextResponse.json(
      { error: 'Failed to update contact' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: contactId } = await params;

    // Verify contact exists and belongs to user
    const { data: existingContact, error: fetchError } = await supabaseAdmin
      .from('crm_contacts')
      .select('id')
      .eq('id', contactId)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existingContact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    // Delete contact
    const { error } = await supabaseAdmin
      .from('crm_contacts')
      .delete()
      .eq('id', contactId)
      .eq('user_id', user.id);

    if (error) {
      console.error('Delete contact error:', error);
      return NextResponse.json(
        { error: 'Failed to delete contact' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Contact deleted successfully' });

  } catch (error) {
    console.error('Delete contact API error:', error);
    return NextResponse.json(
      { error: 'Failed to delete contact' },
      { status: 500 }
    );
  }
}