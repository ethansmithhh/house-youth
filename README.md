# House Youth · Game Lounge Leaderboard

A live, mobile-first leaderboard for the House Youth game lounge, plus a fast
admin tool leaders use to award points during youth night. Built with
Next.js, TypeScript, Tailwind CSS, and Supabase.

- **Public leaderboard** — `/` — no login required, built to be linked from Instagram
- **Hall of Fame** — `/seasons` — past season champions
- **TV / lounge display** — `/display` — full-screen, auto-updating, made for a big screen
- **Admin** — `/admin` — protected, for approved leaders only

Nothing here requires deep coding knowledge to run — follow the steps below
in order. Where you see `like this`, it's something you'll copy and paste.

---

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New project**. Pick any name (e.g. `house-youth`) and a strong database password — save that password somewhere safe, you likely won't need it again but Supabase will ask you to set one.
3. Wait about a minute for the project to finish setting up.

## 2. Run the database setup (the SQL)

1. In your new Supabase project, click **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Open the file `supabase/schema.sql` from this project, copy its entire contents, and paste it into the SQL Editor.
4. Click **Run**. You should see "Success. No rows returned."
5. Repeat with `supabase/seed.sql` if you want sample players and scores to appear immediately (great for previewing the design before your first real youth night — delete them later from the Players page in admin, or just mark them inactive).

This one-time step creates every table, the security rules that keep the
data safe, and the live leaderboard calculations.

## 3. Copy your environment variables

1. In Supabase, click **Project Settings** (gear icon) → **API**.
2. You'll see **Project URL** and an **anon public** key. Copy both.
3. In this project, duplicate the file `.env.example` and rename the copy to `.env.local`.
4. Paste your values in:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```

   You can leave `SUPABASE_SERVICE_ROLE_KEY` blank — it isn't required to run the app; it's only there in case you ever write your own server-side scripts. Never put the service role key in front-end code.

## 4. Create your first admin (leader) account

There's no public sign-up on purpose — only people you approve can award points.

1. In Supabase, go to **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter the leader's email and a password. You can untick "Auto Confirm User" if you'd rather they set their own password via email — for a first admin, ticking it (auto-confirm) is simplest.
3. Copy the new user's **UID** (shown in the users list).
4. Go back to **SQL Editor**, new query, and run (replacing the two placeholders):

   ```sql
   insert into admins (id, display_name)
   values ('paste-the-uid-here', 'Leader Name');
   ```

5. That's it — that person can now sign in at `/admin`. Repeat step 4's insert (with a new user) for every additional leader. Only people with a row in the `admins` table can access the admin area or change any data — this is enforced by the database itself, not just by hiding buttons.

## 5. Run it locally (optional, to preview before deploying)

You'll need [Node.js](https://nodejs.org) installed (the LTS version).

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 6. Deploy to Vercel

1. Push this project to a GitHub repository (create one on [github.com](https://github.com), then follow GitHub's instructions to push this folder to it — or use GitHub Desktop if you prefer a visual tool).
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New → Project**.
3. Import your GitHub repository.
4. Under **Environment Variables**, add the same two values from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**. In a minute or two you'll get a live URL like `house-youth.vercel.app`.

Every time you push a change to GitHub, Vercel redeploys automatically.

## 7. Connect a custom domain (optional, later)

1. In your Vercel project, go to **Settings → Domains**.
2. Enter the domain you own (e.g. `leaderboard.houseyouth.church`) and follow Vercel's instructions to add the DNS records at your domain registrar.
3. Vercel handles HTTPS automatically once the DNS is verified.

## 8. Put it in the Instagram bio

Once deployed, copy your Vercel URL (or custom domain) straight into the
House Youth Instagram bio link. The homepage (`/`) is what people will see —
it needs no login and works great on phones.

For the game lounge TV, open `/display` on the TV's browser (or a laptop/
Fire Stick/Chromecast plugged into it) and leave it open — it updates live
and needs no interaction.

---

## How the data model works

- A **player** never has a stored "score" — their total is always calculated
  live from `point_transactions`, so it can never drift or get out of sync.
- Every award creates a **transaction** (who, how many points, which game,
  when, which leader). Removing an incorrect award **voids** the transaction
  rather than deleting history.
- A **season** is a 5-week block. Only one season is ever `active` at a time.
  Completing a season snapshots the final standings into `season_results`
  (shown forever on `/seasons`) and the next season starts everyone back at
  zero — without deleting anything.
- **Row Level Security** in `supabase/schema.sql` means anyone (even without
  logging in) can *read* the public leaderboard, prizes, and Hall of Fame —
  but only an approved leader can write anything, and that's enforced by the
  database itself, not just by what buttons the app shows.

## Project structure

```
src/
  app/
    page.tsx              Public homepage
    seasons/page.tsx       Hall of Fame
    display/page.tsx       TV / lounge display
    admin/
      login/page.tsx       Leader sign-in
      (app)/                Protected admin area
        page.tsx            Dashboard
        points/page.tsx      Award points (the fast workflow)
        players/page.tsx     Manage players
        season/page.tsx      Season + prize settings
        actions.ts           All admin write operations (server actions)
  components/              UI building blocks
  lib/                     Supabase clients, types, data queries
supabase/
  schema.sql                Full database schema, functions, RLS policies
  seed.sql                   Optional sample data
```

## Customizing

- **Colors / fonts**: `tailwind.config.ts` and `src/app/layout.tsx`.
- **Copy on the homepage** (e.g. "How it works" text): `src/components/how-it-works.tsx`.
- **Footer event line**: editable live from `/admin/season` (no code change needed).
- **Point quick-amounts** (currently +5 / +10 / +20): `src/components/admin/award-points-flow.tsx`, the `QUICK_POINTS` array.
- **Games list**: edit the `games` table in Supabase (Table Editor), or add a row via SQL Editor: `insert into games (name) values ('Valorant');`
