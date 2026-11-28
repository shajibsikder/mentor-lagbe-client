# MentorLagbe — Smart Tuition & Mentorship Platform (Client)

**MentorLagbe** is a full-stack role-based EdTech platform built with **Next.js (App Router)**, **Tailwind CSS**, **Express.js**, **MongoDB**, **JWT**, **ImgBB**, and **Stripe**. It connects qualified Tutors offering subject-wise tuition batches or 1-on-1 mentorship with Students looking for personalized academic guidance, while Admins moderate listings, user roles, and Stripe subscription payments.

## Live URL
* **Live Site:** https://mentor-lagbe-client-rv6j.vercel.app
* **Backend API:** https://mentor-lagbe-server-three-weld.vercel.app

## Demo Credentials (Seeded)
* **Admin:** `admin@mentorlagbe.com` / `Admin123!`
* **Tutor (Pro):** `tutor@mentorlagbe.com` / `Tutor123!`
* **Student (Free):** `student@mentorlagbe.com` / `Student123!`

## Key Features
* **Role-Based Authentication & Persistent Sessions:** Sign Up / Sign In as Student or Tutor; private dashboard routes persist cleanly across page reloads without redirecting to login.
* **Server-Side Search, Filter & Pagination:** Search tuitions by title/subject and filter by Subject, Class Level, and Mode (Online/Offline) with MongoDB `.skip()` & `.limit()` pagination.
* **Role-Restricted Application Flow:** Only Students can apply for tuitions (duplicate applications prevented); Tutors & Admins see a clear role notice.
* **Student Dashboard:** Overview stats, My Applications (cancel pending applications), Saved Tuitions (bookmarks), and 1–5 star Reviews for accepted tuitions.
* **Tutor Dashboard:** Overview stats, Post a Tuition with ImgBB banner upload (Free: max 2 posts, Pro: unlimited), My Tuitions full CRUD (edit, delete, toggle Active/Closed), and Manage Applicants (Accept/Reject).
* **Admin Dashboard:** Platform overview & Stripe revenue stats, User Role Management, Tuition Approval Flow (Approve/Reject), and Stripe Transaction History.
* **Stripe Pro Plans:** Pro Student ($10) & Pro Tutor ($15) Checkout integration with `/payment/success` & `/payment/cancel`.
* **UI & UX:** Dark/Light theme toggle, custom `loading.tsx` skeletons, custom `not-found.tsx` & `error.tsx`, and `sonner` toast notifications.

## Environment Variables (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

## NPM Packages Used
* `next`, `react`, `react-dom`
* `tailwindcss`, `@tailwindcss/turbopack`
* `lucide-react` (Icons)
* `sonner` (Toast notifications)
* `typescript`, `eslint`, `eslint-config-next`

## Running Locally
```bash
npm install
npm run dev
```
