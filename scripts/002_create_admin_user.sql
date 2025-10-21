-- This script creates a default admin user
-- IMPORTANT: Change the email and password after first login!

-- Insert admin profile (will be created after user signs up manually)
-- The admin must sign up first at /auth/sign-up with email: admin@firemencursos.com
-- Then run this script to update their role to admin

-- Update user role to admin (run this after admin signs up)
-- Replace 'admin@firemencursos.com' with the actual admin email
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'admin@firemencursos.com';
