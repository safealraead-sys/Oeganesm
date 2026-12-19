# ORIGINAL + Supabase setup

This repository is being connected to Supabase in stages. The existing storefront pages and demo data are intentionally retained.

## First setup

1. Create a Supabase project at https://supabase.com/dashboard.
2. Open **SQL Editor** in that project.
3. Open `supabase/schema.sql` from this repository, copy its complete contents, paste into SQL Editor, and run it.
4. In **Project Settings → API**, copy the Project URL and the publishable/anon key. These are intended for browser use. Never share or place the `service_role` key in website code.
5. Keep the Project URL and publishable/anon key ready for the next integration step.

## Current foundation

- Profiles are created automatically when an Auth user signs up.
- Store owners submit a store row with status `pending`.
- Public visitors can read only active stores.
- A store owner can see their own application.
- Only an administrator can approve/reject stores or change account roles.
- Row Level Security is enabled.

## Admin bootstrap

After creating your own account, assign the admin role to that exact account from the Supabase SQL Editor. Replace the email below with the email used for your account:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users where email = 'YOUR-LOGIN-EMAIL'
);
```

Run this only for the platform owner's account. Do not expose admin credentials or the service_role key in the website.

## Important

The schema is a first secure foundation, not a finished live marketplace. The frontend must be connected to the project's URL and publishable key, then tested with separate owner and customer accounts before production use.
