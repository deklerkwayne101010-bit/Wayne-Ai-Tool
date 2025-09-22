# Wayne's AI Enhancer: Supabase to Neon Database Migration Guide

This guide provides a comprehensive step-by-step process for migrating the Wayne's AI Enhancer application from Supabase to Neon database for Vercel deployment.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Schema Migration](#schema-migration)
4. [Environment Configuration](#environment-configuration)
5. [Code Changes](#code-changes)
6. [Testing and Validation](#testing-and-validation)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

### Backup Your Data

**⚠️ CRITICAL: Before proceeding, ensure you have a complete backup of your Supabase data.**

```bash
# Export your Supabase data (run this in Supabase SQL editor or CLI)
pg_dump "your-supabase-connection-string" > supabase_backup.sql
```

### Required Tools

- Neon account (https://neon.tech)
- PostgreSQL client (psql) or database management tool
- Node.js and npm
- Vercel CLI (optional, for deployment)

### Current Application Analysis

The application currently uses:
- **Supabase** as the database provider
- **Row Level Security (RLS)** policies with `auth.uid()` functions
- **Supabase client** for database connections
- **Environment variables** for Supabase configuration

## Database Setup

### Step 1: Create Neon Database

1. **Sign up/Login to Neon**
   - Go to https://neon.tech
   - Create a new account or log in

2. **Create a New Project**
   - Click "Create a project"
   - Choose your region (select one close to your users)
   - Set project name: `waynes-ai-enhancer-prod`

3. **Configure Database Settings**
   - Database name: `waynes_ai_enhancer`
   - PostgreSQL version: 15 or 16 (latest stable)
   - Compute size: Free tier for development, Pro for production

4. **Get Connection Details**
   - Go to Dashboard → Connection Details
   - Copy the connection string (it will look like):
     ```
     postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
     ```

### Step 2: Set Up Database Access

1. **Create Database User (Optional but Recommended)**
   ```sql
   -- Connect to your Neon database and run:
   CREATE USER waynes_app WITH PASSWORD 'your_secure_password';
   GRANT ALL PRIVILEGES ON DATABASE waynes_ai_enhancer TO waynes_app;
   ```

2. **Note Connection Limits**
   - Free tier: 100 connections
   - Pro tier: Higher limits available
   - Monitor usage in Neon dashboard

## Schema Migration

### Step 3: Adapt Schema for Neon

The current Supabase schema uses Row Level Security (RLS) with `auth.uid()` functions. Since Neon is a standard PostgreSQL database, we need to:

1. **Remove Supabase-specific RLS policies**
2. **Implement alternative security measures**
3. **Adapt authentication logic**

**Modified Schema for Neon:**

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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
```

### Step 4: Migrate Data (Optional)

If you have existing data to migrate:

```bash
# Restore from Supabase backup (modify the schema first if needed)
psql "your-neon-connection-string" < supabase_backup.sql
```

**Note:** You may need to modify the backup file to remove Supabase-specific elements.

## Environment Configuration

### Step 5: Update Environment Variables

**Update `.env.local` and `.env.example`:**

```bash
# Remove Supabase variables
# SUPABASE_DATABASE_URL=...
# SUPABASE_ANON_KEY=...
# SUPABASE_SERVICE_ROLE_KEY=...

# Add Neon variables
DATABASE_URL=postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/waynes_ai_enhancer?sslmode=require
NEXT_PUBLIC_DATABASE_URL=postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/waynes_ai_enhancer?sslmode=require

# Keep other variables (OpenAI, etc.)
OPENAI_API_KEY=your_openai_api_key_here
AUTOENHANCE_API_KEY=your_autoenhance_api_key_here
```

**For Vercel Deployment:**
- Set these environment variables in your Vercel dashboard
- Ensure `DATABASE_URL` is set as a system environment variable

## Code Changes

### Step 6: Update Database Client

**Replace Supabase client with direct PostgreSQL connection:**

Create a new file `src/lib/neon.ts`:

```typescript
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

// For client-side operations (limited permissions)
export const query = (text: string, params?: any[]) => pool.query(text, params)

// For server-side operations with elevated permissions
export const adminQuery = query // In Neon, we use the same connection

// Helper function to get user from session (implement your auth logic)
export const getCurrentUserId = async (session: any): Promise<string | null> => {
  // Implement based on your authentication system
  return session?.user?.id || null
}

export default pool
```

### Step 7: Update Database Operations

**Update data access functions to use Neon instead of Supabase:**

```typescript
// Example: Replace Supabase queries with Neon queries
import { query, getCurrentUserId } from '@/lib/neon'

// Old Supabase approach:
// const { data, error } = await supabase.from('properties').select('*').eq('user_id', userId)

// New Neon approach:
export const getUserProperties = async (userId: string) => {
  const result = await query(
    'SELECT * FROM properties WHERE user_id = $1',
    [userId]
  )
  return result.rows
}

// For authenticated operations:
export const getUserPropertiesAuth = async (session: any) => {
  const userId = await getCurrentUserId(session)
  if (!userId) throw new Error('Unauthorized')

  return getUserProperties(userId)
}
```

### Step 8: Implement Security

Since we're removing RLS, implement security at the application level:

```typescript
// Middleware for user-scoped operations
export const withUserScope = (handler: Function) => async (req: any, res: any) => {
  const userId = await getCurrentUserId(req.session)
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  // Add user_id to the request for use in queries
  req.userId = userId
  return handler(req, res)
}
```

### Step 9: Update API Routes

**Update all API routes to use Neon instead of Supabase:**

```typescript
// Example API route update
import { query } from '@/lib/neon'
import { withUserScope } from '@/lib/auth-middleware'

export const GET = withUserScope(async (req: any) => {
  const { userId } = req

  const result = await query(
    'SELECT * FROM properties WHERE user_id = $1',
    [userId]
  )

  return Response.json(result.rows)
})
```

## Testing and Validation

### Step 10: Test Database Connection

**Create a connection test script:**

```javascript
// test-neon-connection.js
const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()')
    console.log('✅ Neon connection successful:', result.rows[0])
  } catch (error) {
    console.error('❌ Neon connection failed:', error)
  } finally {
    await pool.end()
  }
}

testConnection()
```

Run the test:
```bash
node test-neon-connection.js
```

### Step 11: Test Application Features

1. **User Registration/Login**
2. **Property CRUD operations**
3. **CRM contact management**
4. **Deal pipeline**
5. **Credit system**
6. **Transaction handling**

### Step 12: Performance Testing

```sql
-- Test query performance
EXPLAIN ANALYZE SELECT * FROM properties WHERE user_id = 'some-uuid';

-- Check index usage
SELECT * FROM pg_stat_user_indexes WHERE schemaname = 'public';
```

## Deployment

### Step 13: Vercel Deployment Configuration

**Update `vercel.json` if needed:**

```json
{
  "env": {
    "DATABASE_URL": "@database-url"
  },
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30
    }
  }
}
```

**Deploy to Vercel:**

```bash
vercel --prod
```

### Step 14: Environment Variables in Vercel

Set the following in Vercel dashboard:
- `DATABASE_URL`
- `OPENAI_API_KEY`
- `AUTOENHANCE_API_KEY`
- Any other required variables

## Troubleshooting

### Common Issues

1. **Connection Timeout**
   ```
   Error: connect ETIMEDOUT
   ```
   - Check Neon connection string
   - Verify firewall settings
   - Ensure Neon project is active

2. **SSL Connection Error**
   ```
   Error: self signed certificate
   ```
   - Add `?sslmode=require` to connection string
   - Or set `ssl: { rejectUnauthorized: false }` in pool config

3. **Authentication Issues**
   - Verify user authentication logic
   - Check session handling
   - Ensure user_id is properly passed to queries

4. **Performance Issues**
   - Monitor query execution times
   - Check index usage
   - Consider connection pooling for high traffic

### Rollback Plan

If migration fails:

1. **Keep Supabase database active** during transition
2. **Have backup scripts ready**
3. **Test thoroughly in staging** before production migration
4. **Monitor application logs** closely after deployment

### Monitoring

**Set up monitoring for:**
- Database connection health
- Query performance
- Error rates
- User activity

**Neon provides:**
- Built-in monitoring dashboard
- Query performance insights
- Connection usage statistics

## Migration Checklist

- [ ] Supabase data backed up
- [ ] Neon database created
- [ ] Schema migrated and adapted
- [ ] Environment variables updated
- [ ] Database client code updated
- [ ] API routes updated
- [ ] Security measures implemented
- [ ] Connection tested
- [ ] Application features tested
- [ ] Performance validated
- [ ] Deployed to Vercel
- [ ] Post-deployment monitoring active

## Additional Resources

- [Neon Documentation](https://neon.tech/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Next.js Database Integration](https://nextjs.org/docs/basic-features/data-fetching)

---

**Migration completed by:** [Your Name]
**Date:** [Date]
**Neon Project:** waynes-ai-enhancer-prod