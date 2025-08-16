# Finanza App - Database Setup Instructions

## Current Status

✅ **Authentication is working** - The app can now create accounts and log users in
✅ **Onboarding flow is complete** - All screens work and data is collected (but not saved to database yet)
✅ **No network errors** - Fixed the "Network request failed" issues

## Next Steps: Setting up the Database

### Option 1: Use the Existing Supabase Project
If your Supabase project `gokqzjpobpxmjqrvfzpq` is still active:

1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Find project `gokqzjpobpxmjqrvfzpq`
3. Go to SQL Editor
4. Run the SQL script from `supabase-setup.sql` in this folder

### Option 2: Create a New Supabase Project
If you need a fresh start:

1. Go to https://supabase.com
2. Create a new project
3. Get your project URL and anon key
4. Update `lib/supabase.ts` with new credentials
5. Run the SQL script from `supabase-setup.sql`

### Option 3: Test Without Database
The app currently works without the database! 
- You can create accounts and log in
- All onboarding data is logged to console
- You can test the complete user experience

## How to Enable Database Saving

Once your database is set up, uncomment the database saving code in these files:
1. `app/auth/signup.tsx` - Profile creation on signup
2. `app/onboarding/profile.tsx` - Profile data saving
3. `app/onboarding/preferences.tsx` - Preferences saving
4. `app/onboarding/financial.tsx` - Financial data saving
5. `app/onboarding/complete.tsx` - Mark onboarding as completed
6. `app/index.tsx` - Check onboarding completion status

## Testing the App

You can now:
1. ✅ Create new accounts
2. ✅ Log in with existing accounts
3. ✅ Go through the complete onboarding flow
4. ✅ See all collected data in the console logs
5. ✅ Navigate to the main app after onboarding

## Database Schema Overview

The `profiles` table will store:
- Basic user info (name, age, profession)
- Financial data (income, savings goals, etc.)
- Preferences (language, notifications, etc.)
- Onboarding completion status

## Notes
- Authentication works with Supabase Auth (no custom tables needed)
- Row Level Security (RLS) is enabled for user data protection
- All user data is only accessible by the user who owns it
