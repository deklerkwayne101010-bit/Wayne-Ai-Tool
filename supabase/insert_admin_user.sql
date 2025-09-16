-- SQL script to insert an admin user into Supabase database for Wayne's AI Enhancer
-- Email: admin@wayneai.com
-- Password: Admin123!
-- Role: admin
-- Initial credits: 1000

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Generate a UUID for the admin user
DO $$
DECLARE
    admin_user_id UUID := gen_random_uuid();
BEGIN
    -- Insert into auth.users (Supabase authentication table)
    INSERT INTO auth.users (
        id,
        email,
        encrypted_password,
        email_confirmed_at,
        created_at,
        updated_at,
        aud,
        role
    ) VALUES (
        admin_user_id,
        'admin@wayneai.com',
        crypt('Admin123!', gen_salt('bf', 8)),
        NOW(),
        NOW(),
        NOW(),
        'authenticated',
        'authenticated'
    );

    -- Insert into users table (custom user profile)
    INSERT INTO users (
        id,
        email,
        name,
        role,
        credit_balance,
        subscription_tier,
        created_at,
        updated_at
    ) VALUES (
        admin_user_id,
        'admin@wayneai.com',
        'Admin User',
        'admin',
        1000,
        'premium',
        NOW(),
        NOW()
    );

    -- Insert initial credits record
    INSERT INTO credits (
        id,
        user_id,
        amount,
        type,
        description,
        created_at
    ) VALUES (
        gen_random_uuid(),
        admin_user_id,
        1000,
        'bonus',
        'Initial admin credits for testing',
        NOW()
    );

    RAISE NOTICE 'Admin user inserted successfully with ID: %', admin_user_id;
END $$;