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

-- Create template_categories table
CREATE TABLE IF NOT EXISTS template_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create canvas_sizes table
CREATE TABLE IF NOT EXISTS canvas_sizes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  aspect_ratio DECIMAL NOT NULL,
  category TEXT DEFAULT 'social', -- 'social', 'print', 'web', 'presentation'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES template_categories(id),
  canvas_size_id UUID REFERENCES canvas_sizes(id),
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  thumbnail_url TEXT,
  preview_url TEXT,
  layers JSONB NOT NULL DEFAULT '[]',
  property_data JSONB NOT NULL DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  is_public BOOLEAN DEFAULT false,
  is_premium BOOLEAN DEFAULT false,
  version TEXT DEFAULT '1.0.0',
  downloads INTEGER DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 0,
  total_ratings INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  trending BOOLEAN DEFAULT false,
  price DECIMAL DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  license TEXT DEFAULT 'free', -- 'free', 'premium', 'subscription'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create template_versions table
CREATE TABLE IF NOT EXISTS template_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID REFERENCES templates(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  changes TEXT,
  layers JSONB NOT NULL,
  canvas_size JSONB NOT NULL,
  property_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES users(id)
);

-- Create template_ratings table
CREATE TABLE IF NOT EXISTS template_ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID REFERENCES templates(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(template_id, user_id)
);

-- Create template_collections table
CREATE TABLE IF NOT EXISTS template_collections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  templates UUID[] DEFAULT '{}',
  is_public BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create template_purchases table
CREATE TABLE IF NOT EXISTS template_purchases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID REFERENCES templates(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  seller_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL NOT NULL,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'completed', -- 'pending', 'completed', 'refunded'
  purchased_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create template_downloads table
CREATE TABLE IF NOT EXISTS template_downloads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID REFERENCES templates(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_templates_author_id ON templates(author_id);
CREATE INDEX IF NOT EXISTS idx_templates_category_id ON templates(category_id);
CREATE INDEX IF NOT EXISTS idx_templates_canvas_size_id ON templates(canvas_size_id);
CREATE INDEX IF NOT EXISTS idx_templates_is_public ON templates(is_public);
CREATE INDEX IF NOT EXISTS idx_templates_is_premium ON templates(is_premium);
CREATE INDEX IF NOT EXISTS idx_templates_featured ON templates(featured);
CREATE INDEX IF NOT EXISTS idx_templates_trending ON templates(trending);
CREATE INDEX IF NOT EXISTS idx_templates_tags ON templates USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_template_versions_template_id ON template_versions(template_id);
CREATE INDEX IF NOT EXISTS idx_template_ratings_template_id ON template_ratings(template_id);
CREATE INDEX IF NOT EXISTS idx_template_ratings_user_id ON template_ratings(user_id);
CREATE INDEX IF NOT EXISTS idx_template_collections_author_id ON template_collections(author_id);
CREATE INDEX IF NOT EXISTS idx_template_collections_templates ON template_collections USING GIN(templates);
CREATE INDEX IF NOT EXISTS idx_template_purchases_buyer_id ON template_purchases(buyer_id);
CREATE INDEX IF NOT EXISTS idx_template_purchases_seller_id ON template_purchases(seller_id);
CREATE INDEX IF NOT EXISTS idx_template_downloads_template_id ON template_downloads(template_id);
CREATE INDEX IF NOT EXISTS idx_template_downloads_user_id ON template_downloads(user_id);

-- Add updated_at triggers for template tables
CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_template_collections_updated_at BEFORE UPDATE ON template_collections FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default template categories
INSERT INTO template_categories (name, description, icon, color, sort_order) VALUES
  ('Residential', 'Templates for residential property marketing', 'home', '#10b981', 1),
  ('Commercial', 'Templates for commercial and office properties', 'building', '#3b82f6', 2),
  ('Luxury', 'Premium templates for high-end properties', 'crown', '#f59e0b', 3),
  ('Multi-Unit', 'Templates for apartments and complexes', 'building-2', '#8b5cf6', 4),
  ('Land', 'Templates for vacant land and development', 'map-pin', '#ef4444', 5),
  ('Industrial', 'Templates for industrial properties', 'factory', '#6b7280', 6),
  ('Social Media', 'Templates optimized for social platforms', 'share', '#ec4899', 7),
  ('Print', 'Templates for print marketing materials', 'printer', '#059669', 8)
ON CONFLICT (name) DO NOTHING;

-- Insert default canvas sizes
INSERT INTO canvas_sizes (name, width, height, aspect_ratio, category) VALUES
  ('Instagram Post', 1080, 1080, 1.0, 'social'),
  ('Instagram Story', 1080, 1920, 0.5625, 'social'),
  ('Facebook Post', 1200, 630, 1.9048, 'social'),
  ('Facebook Cover', 820, 312, 2.6282, 'social'),
  ('Twitter Post', 1200, 675, 1.7778, 'social'),
  ('LinkedIn Post', 1200, 627, 1.9139, 'social'),
  ('A4 Portrait', 595, 842, 0.7071, 'print'),
  ('A4 Landscape', 842, 595, 1.4142, 'print'),
  ('Letter Portrait', 612, 792, 0.7727, 'print'),
  ('Letter Landscape', 792, 612, 1.2941, 'print'),
  ('Business Card', 336, 192, 1.75, 'print'),
  ('Flyer', 595, 395, 1.5063, 'print'),
  ('Web Banner', 1200, 400, 3.0, 'web'),
  ('Presentation Slide', 1024, 576, 1.7778, 'presentation')
ON CONFLICT (name) DO NOTHING;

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