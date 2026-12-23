# Database

| File | Purpose |
| --- | --- |
| `schema.sql` | Creates the `tasks` table, constraints, `updated_at` trigger and security rules |
| `seed.sql` | Optional: inserts five sample tasks |

## Supabase setup

### 1. Open the SQL Editor
Sign in at <https://supabase.com/dashboard>, open the TaskFlow project, choose **SQL Editor** in the left sidebar and start a new query.

### 2. Execute `schema.sql`
Copy the whole file into the editor and select **Run**. The expected message is "Success. No rows returned". If the dashboard warns about the query, check that the text matches the file before confirming.

### 3. Execute `seed.sql` (optional)
Start another new query, paste the whole file and select **Run**. Running it twice does not create duplicates.

### 4. Obtain the URL and secret key
- **Project URL:** select **Connect** at the top of the project and copy the URL, which looks like `https://<project-ref>.supabase.co`.
- **Secret key:** open **Settings > API Keys**, then the **Publishable and secret API keys** tab. Copy a key from the **Secret keys** section. It starts with `sb_secret_`.

Do not use the publishable key (`sb_publishable_`). Put both values in `backend/.env`:

```text
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
```

The secret key bypasses Row Level Security. Never commit it, share it, show it in a screenshot or use it in the frontend.

### 5. Verify the table
Open **Table Editor > tasks**. With the seed data there should be five rows. Then test the backend connection:

```powershell
cd backend
npm run db:check
```
