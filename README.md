# Investment Matching Platform

A web platform that connects investors with project owners. Project owners publish business ideas with a description, the investment they need and the return they expect. Investors browse approved projects and send investment proposals. Administrators verify users and projects and remove suspicious content.

## Tech stack

| Area | Tool |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org) (App Router) with React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | SQLite through [Prisma 6](https://www.prisma.io) |
| Validation | zod |
| Password hashing | bcryptjs |
| Login sessions | Signed cookie (JWT) with jose |
| Tests | Vitest |
| Linting | ESLint (`next/core-web-vitals`) |
| Runtime | Node.js 22 (pinned in `mise.toml`) |

## Features

| Feature | Jira | Status |
| --- | --- | --- |
| User registration | DEV-3 | Done |
| Project details page | DEV-6 | Done |
| User login | DEV-4 | Done |
| Browse projects | DEV-5 | Done |
| Create and edit projects | DEV-7, DEV-8 | Planned |
| Submit and view proposals | DEV-9, DEV-10 | Planned |
| Admin approval | DEV-11 | Planned |
| Proposal status | DEV-12 | Planned |

## Getting started

You need Node.js 22 and npm. With [mise](https://mise.jdx.dev) installed, `mise install` picks up the right Node version.

```bash
git clone git@github.com:Komil484/investment-platform.git
cd investment-platform

cp .env.example .env    # database path and the secret for login cookies
npm install             # also generates the Prisma client
npm run db:migrate      # creates prisma/dev.db and its tables
npm run db:seed         # adds the demo data listed below
npm run dev             # http://localhost:3000
```

## Demo data

`npm run db:seed` adds two demo accounts and three projects. You can run it more than once.

| Project | Status | URL |
| --- | --- | --- |
| Rooftop Solar for Small Businesses | Approved | http://localhost:3000/projects/rooftop-solar |
| Farm-to-Table Delivery App | Approved | http://localhost:3000/projects/farm-to-table |
| Coding Bootcamp for Teenagers | Pending | http://localhost:3000/projects/coding-bootcamp |

| Name | Role | Email | Password |
| --- | --- | --- | --- |
| Ian Investor | Investor | `investor@example.com` | `password123` |
| Omar Owner | Project Owner | `owner@example.com` | `password123` |

All three projects belong to Omar Owner. Only the two approved ones show up in the project list.

## Trying it out

### Register a user

1. Open http://localhost:3000 and click **Create an account**, or go straight to http://localhost:3000/register.
2. Fill in the form, for example:
   - Full name: `Ivy Investor`
   - Email: `ivy@example.com`
   - Password: `password123`
   - I am joining as: **Investor**
3. Click **Create account**. The page shows "Account created" and welcomes Ivy by name.
4. Go back to `/register` and submit `ivy@example.com` again. The form shows "An account with this email already exists."
5. Try invalid values to see the field errors: a one-letter name, an email without `@`, or a password shorter than 8 characters.

To see the stored account, run `npx prisma studio` and open the **User** table. The password column holds a bcrypt hash, not the password itself.

### Log in and out

1. Click **Log in** in the top bar, or go to http://localhost:3000/login.
2. Enter `investor@example.com` and a wrong password like `hello123`. You get "Wrong email or password." and stay logged out.
3. Now use the right password, `password123`. You go to the home page, which says "You are logged in as **Ian Investor** (Investor)". The top bar shows the same name and role.
4. While logged in, open `/login` or `/register`. Both send you back to the home page.
5. Click **Log out** in the top bar. The home page shows the **Create an account** and **Log in** buttons again.
6. Log in as `owner@example.com` to see the Project Owner role, or use the account you made in the step above.

The login is kept in an httpOnly cookie called `session` for 7 days.

### Browse projects

1. Click **Projects** in the top bar, or **Browse projects** on the home page. This opens http://localhost:3000/projects.
2. The page says "2 approved projects" and shows two cards:
   - **Rooftop Solar for Small Businesses**: Energy, Approved, $120,000, 14%
   - **Farm-to-Table Delivery App**: Agriculture, Approved, $45,000, 22.5%
3. Each card shows a short version of the description. Long descriptions end with "…".
4. **Coding Bootcamp for Teenagers** is not in the list, because it is still pending.
5. Click a card to open that project's page. The **← All projects** link takes you back.

The list works the same whether you are logged in or not.

### Open a project page

1. Open http://localhost:3000/projects/rooftop-solar. The page shows:
   - Category **Energy** and a green **Approved** badge
   - The name, "by Omar Owner" and the listing date
   - Required investment **$120,000** and expected annual return **14%**
   - The full description
2. Open http://localhost:3000/projects/farm-to-table. It shows **$45,000** and **22.5%**.
3. Open http://localhost:3000/projects/coding-bootcamp. It shows **Page not found**, because pending projects are hidden until an administrator approves them.
4. Open any made-up id, such as http://localhost:3000/projects/abc. It also shows **Page not found**.

## Automated tests

```bash
npm test
```

The tests use their own database, `prisma/test.db`, which is recreated on every run, so your demo data is left alone.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types with `tsc` |
| `npm test` | Run the Vitest suite |
| `npm run db:migrate` | Apply migrations to the dev database (and create new ones after schema changes) |
| `npm run db:seed` | Add the demo data |

## Project structure

```
prisma/
  schema.prisma     database models
  migrations/       SQL migrations
  seed.ts           demo data
src/
  app/              pages and server actions (Next.js App Router)
  components/       shared UI components
  lib/              database client, validation, constants, formatting
  server/           data access used by pages and actions
tests/              Vitest tests
```

## Versioning

The project follows [Semantic Versioning](https://semver.org/). A version number is `MAJOR.MINOR.PATCH`:

| Part | When to raise it | Example |
| --- | --- | --- |
| MAJOR | A change that breaks existing behaviour, such as removing a page or changing the database in a way old data cannot follow | 1.1.0 → 2.0.0 |
| MINOR | A new feature that keeps everything else working | 1.0.0 → 1.1.0 |
| PATCH | A bug fix only | 1.1.0 → 1.1.1 |

When you raise one part, the parts after it go back to 0.

To release a new version:

1. Change `version` in `package.json` (`npm version minor --no-git-tag-version` also updates `package-lock.json`).
2. Add a section for the version to `CHANGE_LOG.md`, with today's date and your name on your entries.
3. Merge to `main`, then tag the merge commit `vX.Y.Z` and publish a GitHub release with the changelog section as its notes.

Released versions are listed under [Releases](https://github.com/Komil484/investment-platform/releases).

## Team

Ahmad, Akmal, Komil, Kamoliddin, Nihola
