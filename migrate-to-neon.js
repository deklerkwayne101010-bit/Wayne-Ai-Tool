const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

// Neon-compatible schema (without Supabase RLS)
const neonSchema = `
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if they exist (optional, uncomment if you want to drop and recreate)
-- DROP TABLE IF EXISTS transactions CASCADE;
-- DROP TABLE IF EXISTS deals CASCADE;
-- DROP TABLE IF EXISTS crm_contacts CASCADE;
-- DROP TABLE IF EXISTS properties CASCADE;
-- DROP TABLE IF EXISTS credits CASCADE;
-- DROP TABLE IF EXISTS users CASCADE;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'agent',
  credit_balance INTEGER DEFAULT 0,
  subscription_tier TEXT DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create credits table for tracking credit usage
CREATE TABLE IF NOT EXISTS credits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  type TEXT NOT NULL, -- 'purchase', 'usage', 'bonus'
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  size_sqm DECIMAL,
  location TEXT NOT NULL,
  price DECIMAL NOT NULL,
  description TEXT,
  ai_generated_description TEXT,
  status TEXT DEFAULT 'active', -- 'active', 'sold', 'rented'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create crm_contacts table
CREATE TABLE IF NOT EXISTS crm_contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  lead_status TEXT DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed'
  budget_min DECIMAL,
  budget_max DECIMAL,
  preferred_locations TEXT[],
  notes TEXT,
  last_contacted TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create deals table
CREATE TABLE IF NOT EXISTS deals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES crm_contacts(id) ON DELETE CASCADE,
  stage TEXT DEFAULT 'prospecting', -- 'prospecting', 'qualification', 'proposal', 'negotiation', 'closed_won', 'closed_lost'
  value DECIMAL NOT NULL,
  commission DECIMAL DEFAULT 0,
  notes TEXT,
  expected_close_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'credit_purchase', 'subscription', 'refund'
  amount DECIMAL NOT NULL,
  credits INTEGER NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'completed', 'failed'
  reference TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_credits_user_id ON credits(user_id);
CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);
CREATE INDEX IF NOT EXISTS idx_crm_contacts_user_id ON crm_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_deals_user_id ON deals(user_id);
CREATE INDEX IF NOT EXISTS idx_deals_property_id ON deals(property_id);
CREATE INDEX IF NOT EXISTS idx_deals_contact_id ON deals(contact_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_crm_contacts_updated_at BEFORE UPDATE ON crm_contacts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_deals_updated_at BEFORE UPDATE ON deals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
`

async function migrateToNeon() {
  console.log('🚀 Starting migration to Neon database...')

  const client = await pool.connect()

  try {
    // Start transaction
    await client.query('BEGIN')

    console.log('📝 Creating schema...')
    await client.query(neonSchema)

    // Check if we have sample data to insert
    const hasUsers = (await client.query('SELECT COUNT(*) FROM users')).rows[0].count > 0

    if (!hasUsers) {
      console.log('👤 Inserting sample admin user...')

      // Insert sample admin user (you should change this password)
      const adminUserId = '550e8400-e29b-41d4-a716-446655440000' // Fixed UUID for admin
      await client.query(`
        INSERT INTO users (id, email, name, role, credit_balance, subscription_tier)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (email) DO NOTHING
      `, [adminUserId, 'admin@waynes.ai', 'Admin User', 'admin', 1000, 'premium'])

      console.log('✅ Sample admin user created: admin@waynes.ai')
    }

    await client.query('COMMIT')
    console.log('✅ Migration completed successfully!')

    // Verify migration
    console.log('🔍 Verifying migration...')
    const tables = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `)

    console.log('📋 Created tables:')
    tables.rows.forEach(row => {
      console.log(`   - ${row.table_name}`)
    })

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('❌ Migration failed:', error.message)
    throw error
  } finally {
    client.release()
  }
}

async function migrateDataFromSupabase(backupFilePath) {
  console.log('📦 Migrating data from Supabase backup...')

  if (!fs.existsSync(backupFilePath)) {
    console.error(`❌ Backup file not found: ${backupFilePath}`)
    return
  }

  const client = await pool.connect()

  try {
    // Read and execute backup file
    const backupSQL = fs.readFileSync(backupFilePath, 'utf8')

    // Split into individual statements and execute
    const statements = backupSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'))

    console.log(`📄 Executing ${statements.length} SQL statements...`)

    for (const statement of statements) {
      if (statement.toLowerCase().includes('create extension') ||
          statement.toLowerCase().includes('create table') ||
          statement.toLowerCase().includes('create index') ||
          statement.toLowerCase().includes('create trigger')) {
        // Skip schema creation statements as we've already created the schema
        continue
      }

      try {
        await client.query(statement)
      } catch (error) {
        console.warn(`⚠️  Skipping statement due to error: ${error.message}`)
      }
    }

    console.log('✅ Data migration completed!')

  } catch (error) {
    console.error('❌ Data migration failed:', error.message)
    throw error
  } finally {
    client.release()
  }
}

// CLI interface
async function main() {
  const command = process.argv[2]

  switch (command) {
    case 'schema':
      await migrateToNeon()
      break

    case 'data':
      const backupPath = process.argv[3]
      if (!backupPath) {
        console.error('❌ Please provide path to Supabase backup file')
        console.error('Usage: node migrate-to-neon.js data /path/to/backup.sql')
        process.exit(1)
      }
      await migrateDataFromSupabase(backupPath)
      break

    case 'full':
      await migrateToNeon()
      const backupFile = process.argv[3]
      if (backupFile) {
        await migrateDataFromSupabase(backupFile)
      }
      break

    default:
      console.log('🔧 Neon Migration Tool')
      console.log('')
      console.log('Usage:')
      console.log('  node migrate-to-neon.js schema          # Create schema only')
      console.log('  node migrate-to-neon.js data <file>     # Migrate data from backup')
      console.log('  node migrate-to-neon.js full [file]     # Full migration')
      break
  }

  await pool.end()
}

if (require.main === module) {
  main().catch(console.error)
}

module.exports = { migrateToNeon, migrateDataFromSupabase }