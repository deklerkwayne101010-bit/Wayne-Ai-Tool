import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function insertAdminUser() {
  try {
    console.log('Inserting admin user...');

    // First, try to sign up the user through Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: 'admin@wayneai.com',
      password: 'Admin123!',
      email_confirm: true,
      user_metadata: {
        name: 'Admin User'
      }
    });

    if (authError) {
      console.error('Error creating auth user:', authError);
      return;
    }

    console.log('Auth user created:', authData.user.id);

    // Insert into custom users table
    const { error: userError } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
        email: 'admin@wayneai.com',
        name: 'Admin User',
        role: 'admin',
        credit_balance: 1000,
        subscription_tier: 'premium'
      });

    if (userError) {
      console.error('Error inserting user profile:', userError);
      return;
    }

    // Insert initial credits
    const { error: creditsError } = await supabase
      .from('credits')
      .insert({
        user_id: authData.user.id,
        amount: 1000,
        type: 'bonus',
        description: 'Initial admin credits for testing'
      });

    if (creditsError) {
      console.error('Error inserting credits:', creditsError);
      return;
    }

    console.log('Admin user inserted successfully!');
    console.log('Email: admin@wayneai.com');
    console.log('Password: Admin123!');

  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

insertAdminUser();