# 📝 My Blog

A full stack blog website built to demonstrate **real-world user authentication** in a Next.js application. The project showcases role-based access control with two distinct user types — an admin who can write and publish posts, and readers who can sign up, log in, and leave comments.

Built with **Next.js**, **Supabase**, and **Tailwind CSS**. Deployed on **Vercel**.

> 🎯 **Purpose:** This project was built as part of a full stack development challenge (Round 2) with the goal of implementing a fully functional website with real user authentication, a backend system, database integration, and live deployment.

---

## ✨ Features

- **Authentication** — Reader signup/login and a separate admin account
- **Blog posts** — Admin can create and delete posts from a protected panel
- **Comments** — Logged in readers can post and delete their own comments
- **Protected routes** — Admin panel is inaccessible to regular users
- **Responsive design** — Works on desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router), React |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Deployment | Vercel |

---

## 📁 Project Structure

```
app/
├── layout.jsx              # Root layout with Navbar
├── page.jsx                # Homepage
├── blog/
│   ├── page.jsx            # Blog listing page
│   └── [slug]/
│       └── page.jsx        # Individual blog post + comments
├── login/
│   └── page.jsx            # Login page
├── signup/
│   └── page.jsx            # Signup page
├── admin/
│   └── page.jsx            # Admin panel (protected)
├── auth/
│   └── callback/
│       └── route.js        # Auth callback handler
└── components/
    ├── Navbar.jsx           # Navigation bar
    └── Comments.jsx         # Comments section
lib/
└── supabase.js             # Supabase client
```

---

## 🗄️ Database Schema

### `posts`
| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| title | text | Post title |
| content | text | Post content |
| slug | text | URL-friendly title (unique) |
| created_at | timestamp | Creation date |

### `comments`
| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| post_id | uuid | References posts(id) |
| user_id | uuid | References auth.users(id) |
| user_email | text | Commenter's email |
| content | text | Comment content |
| created_at | timestamp | Creation date |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account
- A [Vercel](https://vercel.com) account (for deployment)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Supabase
- Create a new project at [supabase.com](https://supabase.com)
- Run the following SQL in the **SQL Editor**:

```sql
-- Posts table
create table posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  slug text unique not null,
  created_at timestamp default now()
);

alter table posts enable row level security;
create policy "Public can read posts" on posts for select using (true);
create policy "Auth users can do everything" on posts for all using (auth.role() = 'authenticated');

-- Comments table
create table comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references posts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  user_email text not null,
  content text not null,
  created_at timestamp default now()
);

alter table comments enable row level security;
create policy "Anyone can read comments" on comments for select using (true);
create policy "Authenticated users can insert comments" on comments for insert with check (auth.role() = 'authenticated');
create policy "Users can delete own comments" on comments for delete using (auth.uid() = user_id);
```

### 4. Configure environment variables
Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_ADMIN_EMAIL=your_admin_email
```

Find your Supabase URL and anon key in **Project Settings → API**.

### 5. Create an admin account
- Go to Supabase → **Authentication → Users → Add User**
- Create a user with your admin email and a password
- Make sure this email matches `NEXT_PUBLIC_ADMIN_EMAIL` in your `.env.local`

### 6. Run the development server
```bash
npm run dev
```

Visit `http://localhost:3000`

---

## 🌍 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add your environment variables in Vercel's **Environment Variables** settings
4. Click **Deploy**

### After deployment
Go to Supabase → **Authentication → URL Configuration** and add your Vercel URL to **Redirect URLs**:
```
https://your-project.vercel.app
```

---

## 🔐 Authentication — The Core of This Project

Authentication is the primary focus of this project. It is implemented using **Supabase Auth** and demonstrates the following concepts:

### Role-based access
| Role | Access |
|---|---|
| **Guest** | Can read all posts and comments, cannot interact |
| **Reader** | Can sign up, log in, post and delete their own comments |
| **Admin** | Full access — can write/delete posts, identified by a specific email |

### How it works
- **Signup/Login** — Handled via Supabase Auth with email and password
- **Session management** — Supabase session is tracked across the app using `onAuthStateChange`, keeping the navbar and UI in sync with auth state at all times
- **Route protection** — The `/admin` route checks the session on load and redirects unauthorized users, both non-logged-in users and logged-in readers
- **Row Level Security (RLS)** — Supabase RLS policies ensure that even direct API calls are blocked if the user doesn't have the right permissions. Only authenticated users can insert comments, and users can only delete their own
- **Admin identification** — The admin is identified by a specific email stored in an environment variable, keeping it out of the codebase

---

## 📄 License

MIT
