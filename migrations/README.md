# Database Migrations

This folder contains SQL migrations for the Supabase project.

## Files (apply in order)

1. `0001_extensions.sql`
   - Enables the `pgcrypto` extension for `gen_random_uuid()`.

2. `0002_profiles.sql`
   - Creates a `profiles` table keyed by `auth.users.id`.
   - Sets up a trigger to auto-insert a profile on new user signups.
   - Enables RLS with self-service policies (users can manage their own profile).

3. `0003_downloads.sql`
   - Creates the `downloads` table used by the app.

4. `0004_downloads_policies.sql`
   - Enables RLS policies for `downloads` (public read; authenticated insert/update/delete their own rows).

5. `0005_storage_buckets_policies.sql`
   - Creates a public Storage bucket named `downloads` (if it does not exist).
   - Adds storage policies to allow public reads and authenticated writes/updates/deletes.

## How to apply

Option A: Supabase SQL editor (recommended)
- In the Supabase dashboard → SQL editor, paste and run each file in the order above.

Option B: Supabase CLI
- Install: https://supabase.com/docs/guides/cli
- Login: `supabase login`
- Link project: `supabase link --project-ref <your-project-ref>`
- Run migrations: `supabase db push` or `supabase migration up` depending on your setup.

Note: Ensure environment variables in `.env` are set in your hosting environment for the frontend to talk to Supabase.
