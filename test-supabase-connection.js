const { createClient } = require('@supabase/supabase-js');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('🔍 Comprehensive Supabase Connection Test...\n');

// Check if environment variables are set
console.log('📋 Environment Variables:');
console.log(`NEXT_PUBLIC_SUPABASE_URL: ${supabaseUrl ? '✅ Set' : '❌ Missing'}`);
console.log(`NEXT_PUBLIC_SUPABASE_ANON_KEY: ${supabaseAnonKey ? '✅ Set' : '❌ Missing'}`);
console.log(`SUPABASE_SERVICE_ROLE_KEY: ${supabaseServiceRoleKey ? '✅ Set' : '❌ Missing'}\n`);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing required environment variables');
  process.exit(1);
}

// Test client-side connection
console.log('🔗 Testing client-side connection...');
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    // Test basic connection by trying to get the current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError && userError.message !== 'Auth session missing!') {
      console.log('⚠️  Auth session missing (expected for anonymous connection)');
    } else if (user) {
      console.log('✅ Client connection successful - User authenticated');
    } else {
      console.log('✅ Client connection successful - Anonymous access');
    }

    // Test database connection by checking if tables exist
    console.log('\n🗄️  Testing database schema...');

    const tables = ['users', 'credits', 'properties', 'crm_contacts', 'deals', 'transactions'];

    for (const table of tables) {
      try {
        const { data, error } = await supabase
          .from(table)
          .select('*')
          .limit(1);

        if (error) {
          if (error.code === 'PGRST116') {
            console.log(`❌ Table '${table}' does not exist`);
          } else if (error.message.includes('permission denied')) {
            console.log(`⚠️  Table '${table}' exists but access denied (RLS policy)`);
          } else {
            console.log(`⚠️  Table '${table}' query failed: ${error.message}`);
          }
        } else {
          console.log(`✅ Table '${table}' exists and accessible`);
        }
      } catch (error) {
        console.log(`❌ Error checking table '${table}': ${error.message}`);
      }
    }

  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
  }

  // Test admin connection if service role key is available
  if (supabaseServiceRoleKey) {
    console.log('\n👑 Testing admin connection...');
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);

    try {
      // Test admin access to tables
      const tables = ['users', 'credits', 'properties', 'crm_contacts', 'deals', 'transactions'];

      for (const table of tables) {
        try {
          const { data, error } = await supabaseAdmin
            .from(table)
            .select('count')
            .limit(1);

          if (error) {
            if (error.code === 'PGRST116') {
              console.log(`❌ Admin: Table '${table}' does not exist`);
            } else {
              console.log(`⚠️  Admin: Table '${table}' query failed: ${error.message}`);
            }
          } else {
            console.log(`✅ Admin: Table '${table}' accessible`);
          }
        } catch (error) {
          console.log(`❌ Admin: Error checking table '${table}': ${error.message}`);
        }
      }

      // Test storage buckets
      console.log('\n🪣 Testing storage buckets...');
      const buckets = ['photos', 'user-assets'];

      for (const bucket of buckets) {
        try {
          const { data, error } = await supabaseAdmin.storage
            .from(bucket)
            .list();

          if (error) {
            if (error.message.includes('not found')) {
              console.log(`❌ Storage bucket '${bucket}' does not exist`);
            } else {
              console.log(`⚠️  Storage bucket '${bucket}' error: ${error.message}`);
            }
          } else {
            console.log(`✅ Storage bucket '${bucket}' exists`);
          }
        } catch (error) {
          console.log(`❌ Error checking storage bucket '${bucket}': ${error.message}`);
        }
      }

    } catch (error) {
      console.error('❌ Admin connection test failed:', error.message);
    }
  }

  console.log('\n🏁 Connection test completed');
  console.log('\n💡 Recommendations:');
  console.log('   - If tables are missing, run the schema.sql file in Supabase SQL editor');
  console.log('   - If storage buckets are missing, run the storage_setup.sql file');
  console.log('   - Check RLS policies if access is denied');
}

testConnection();