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

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own profile" ON users;
DROP POLICY IF EXISTS "Users can update their own profile" ON users;
DROP POLICY IF EXISTS "Users can view their own credits" ON credits;
DROP POLICY IF EXISTS "Users can insert their own credits" ON credits;
DROP POLICY IF EXISTS "Users can view their own properties" ON properties;
DROP POLICY IF EXISTS "Users can insert their own properties" ON properties;
DROP POLICY IF EXISTS "Users can update their own properties" ON properties;
DROP POLICY IF EXISTS "Users can delete their own properties" ON properties;
DROP POLICY IF EXISTS "Users can view their own contacts" ON crm_contacts;
DROP POLICY IF EXISTS "Users can insert their own contacts" ON crm_contacts;
DROP POLICY IF EXISTS "Users can update their own contacts" ON crm_contacts;
DROP POLICY IF EXISTS "Users can delete their own contacts" ON crm_contacts;
DROP POLICY IF EXISTS "Users can view their own deals" ON deals;
DROP POLICY IF EXISTS "Users can insert their own deals" ON deals;
DROP POLICY IF EXISTS "Users can update their own deals" ON deals;
DROP POLICY IF EXISTS "Users can delete their own deals" ON deals;
DROP POLICY IF EXISTS "Users can view their own transactions" ON transactions;
DROP POLICY IF EXISTS "Users can insert their own transactions" ON transactions;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for credits table
CREATE POLICY "Users can view their own credits" ON credits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own credits" ON credits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for properties table
CREATE POLICY "Users can view their own properties" ON properties
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own properties" ON properties
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own properties" ON properties
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own properties" ON properties
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for crm_contacts table
CREATE POLICY "Users can view their own contacts" ON crm_contacts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own contacts" ON crm_contacts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own contacts" ON crm_contacts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own contacts" ON crm_contacts
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for deals table
CREATE POLICY "Users can view their own deals" ON deals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own deals" ON deals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own deals" ON deals
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own deals" ON deals
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for transactions table
CREATE POLICY "Users can view their own transactions" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own transactions" ON transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Drop existing indexes if they exist
DROP INDEX IF EXISTS idx_credits_user_id;
DROP INDEX IF EXISTS idx_properties_user_id;
DROP INDEX IF EXISTS idx_crm_contacts_user_id;
DROP INDEX IF EXISTS idx_deals_user_id;
DROP INDEX IF EXISTS idx_deals_property_id;
DROP INDEX IF EXISTS idx_deals_contact_id;
DROP INDEX IF EXISTS idx_transactions_user_id;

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

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
DROP TRIGGER IF EXISTS update_properties_updated_at ON properties;
DROP TRIGGER IF EXISTS update_crm_contacts_updated_at ON crm_contacts;
DROP TRIGGER IF EXISTS update_deals_updated_at ON deals;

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

-- Enable Row Level Security for template tables
ALTER TABLE template_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE canvas_sizes ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_downloads ENABLE ROW LEVEL SECURITY;

-- RLS Policies for template_categories (public read)
CREATE POLICY "Anyone can view template categories" ON template_categories FOR SELECT USING (true);

-- RLS Policies for canvas_sizes (public read)
CREATE POLICY "Anyone can view canvas sizes" ON canvas_sizes FOR SELECT USING (true);

-- RLS Policies for templates
CREATE POLICY "Anyone can view public templates" ON templates FOR SELECT USING (is_public = true);
CREATE POLICY "Users can view their own templates" ON templates FOR SELECT USING (auth.uid() = author_id);
CREATE POLICY "Users can insert their own templates" ON templates FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can update their own templates" ON templates FOR UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Users can delete their own templates" ON templates FOR DELETE USING (auth.uid() = author_id);

-- RLS Policies for template_versions
CREATE POLICY "Users can view versions of their own templates" ON template_versions FOR SELECT USING (
  EXISTS (SELECT 1 FROM templates WHERE id = template_id AND author_id = auth.uid())
);
CREATE POLICY "Users can insert versions for their own templates" ON template_versions FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM templates WHERE id = template_id AND author_id = auth.uid())
);

-- RLS Policies for template_ratings
CREATE POLICY "Anyone can view template ratings" ON template_ratings FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert ratings" ON template_ratings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own ratings" ON template_ratings FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for template_collections
CREATE POLICY "Anyone can view public collections" ON template_collections FOR SELECT USING (is_public = true);
CREATE POLICY "Users can view their own collections" ON template_collections FOR SELECT USING (auth.uid() = author_id);
CREATE POLICY "Users can insert their own collections" ON template_collections FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can update their own collections" ON template_collections FOR UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Users can delete their own collections" ON template_collections FOR DELETE USING (auth.uid() = author_id);

-- RLS Policies for template_purchases
CREATE POLICY "Users can view their own purchases" ON template_purchases FOR SELECT USING (auth.uid() = buyer_id);
CREATE POLICY "Users can view sales of their templates" ON template_purchases FOR SELECT USING (auth.uid() = seller_id);

-- RLS Policies for template_downloads
CREATE POLICY "Users can view their own downloads" ON template_downloads FOR SELECT USING (auth.uid() = user_id);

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