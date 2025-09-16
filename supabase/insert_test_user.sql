-- SQL script to insert a test user into Supabase database
-- Email: test@example.com
-- Password: password123
-- Initial credits: 100

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Generate a UUID for the test user
DO $$
DECLARE
    test_user_id UUID := gen_random_uuid();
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
        test_user_id,
        'test@example.com',
        crypt('password123', gen_salt('bf', 8)),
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
        test_user_id,
        'test@example.com',
        'Test User',
        'agent',
        100,
        'free',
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
        test_user_id,
        100,
        'bonus',
        'Initial test credits',
        NOW()
    );

    RAISE NOTICE 'Test user inserted successfully with ID: %', test_user_id;
END $$;