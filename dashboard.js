// ─────────────────────────────────────────────
//  Dashboard — dashboard.js
// ─────────────────────────────────────────────

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL      = 'https://mxtoeumnaciwrojekqar.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14dG9ldW1uYWNpd3JvamVrcWFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzQxMzAsImV4cCI6MjA3NjMxMDEzMH0.l9GrxbS7rAPNBjWYJ0tUdDgly_hLogY9FYr6c59lBzQ'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const emailDisplay = document.getElementById('user-email-display')
const logoutBtn    = document.getElementById('logout-btn')

// ── Auth Guard — agar login nahi hai to wapas login pe ──
const { data } = await supabase.auth.getSession()

if (!data.session) {
  window.location.href = 'login.html'
} else {
  emailDisplay.textContent = data.session.user.email
}

// ── Logout ────────────────────────────────────
logoutBtn.addEventListener('click', async () => {
  await supabase.auth.signOut()
  window.location.href = 'login.html'
})