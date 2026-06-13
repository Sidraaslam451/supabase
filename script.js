// ─────────────────────────────────────────────
//  Supabase Signup — index.js
// ─────────────────────────────────────────────

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// ── Supabase Config ───────────────────────────
// ⚠️  Move these to environment variables in production
const SUPABASE_URL = 'https://mxtoeumnaciwrojekqar.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14dG9ldW1uYWNpd3JvamVrcWFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzQxMzAsImV4cCI6MjA3NjMxMDEzMH0.l9GrxbS7rAPNBjWYJ0tUdDgly_hLogY9FYr6c59lBzQ'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ── DOM Refs ──────────────────────────────────
const emailInput  = document.getElementById('email')
const pwInput     = document.getElementById('password')
const submitBtn   = document.getElementById('submit-btn')
const btnLabel    = document.getElementById('btn-label')
const btnSpinner  = document.getElementById('btn-spinner')
const emailError  = document.getElementById('email-error')
const pwError     = document.getElementById('pw-error')
const toast       = document.getElementById('toast')
const toastMsg    = document.getElementById('toast-msg')
const toastIcon   = document.getElementById('toast-icon')
const togglePw    = document.getElementById('toggle-pw')
const eyeIcon     = document.getElementById('eye-icon')

// ── Password Visibility Toggle ────────────────
togglePw.addEventListener('click', () => {
  const isHidden = pwInput.type === 'password'
  pwInput.type = isHidden ? 'text' : 'password'

  // swap icon between eye / eye-off
  eyeIcon.innerHTML = isHidden
    ? `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
       <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
       <line x1="1" y1="1" x2="23" y2="23"/>`
    : `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
       <circle cx="12" cy="12" r="3"/>`
})

// ── Clear errors on input ─────────────────────
emailInput.addEventListener('input', () => clearError(emailInput, emailError))
pwInput.addEventListener('input',    () => clearError(pwInput, pwError))

// ── Submit ────────────────────────────────────
submitBtn.addEventListener('click', handleSignup)

// Allow Enter key from password field
pwInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSignup()
})

async function handleSignup() {
  // 1. Read values at the moment of click (not on page load!)
  const email    = emailInput.value.trim()
  const password = pwInput.value

  // 2. Validate
  let hasError = false

  if (!email) {
    showFieldError(emailInput, emailError, 'Email is required.')
    hasError = true
  } else if (!isValidEmail(email)) {
    showFieldError(emailInput, emailError, 'Enter a valid email address.')
    hasError = true
  }

  if (!password) {
    showFieldError(pwInput, pwError, 'Password is required.')
    hasError = true
  } else if (password.length < 6) {
    showFieldError(pwInput, pwError, 'Password must be at least 6 characters.')
    hasError = true
  }

  if (hasError) return

  // 3. Loading state
  setLoading(true)

  // 4. Supabase signup
  const { data, error } = await supabase.auth.signUp({ email, password })

  setLoading(false)

  // 5. Handle response
  if (error) {
    showToast('error', error.message)
    return
  }

  // Supabase sends a confirmation email — check if user needs to verify
  if (data.user && data.user.identities?.length === 0) {
    showToast('error', 'An account with this email already exists.')
    return
  }

  showToast('success', 'Account created! Check your email, then sign in.')
  emailInput.value = ''
  pwInput.value    = ''

  // 2 second baad login page pe redirect
  setTimeout(() => {
    window.location.href = 'login.html'
  }, 2000)
}

// ── Helpers ───────────────────────────────────

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function showFieldError(input, errorEl, message) {
  input.classList.add('input-error')
  errorEl.textContent = message
}

function clearError(input, errorEl) {
  input.classList.remove('input-error')
  errorEl.textContent = ''
}

function setLoading(loading) {
  submitBtn.disabled   = loading
  btnLabel.hidden      = loading
  btnSpinner.hidden    = !loading
}

function showToast(type, message) {
  toast.hidden       = false
  toast.className    = `toast toast-${type}`
  toastIcon.textContent = type === 'success' ? '✓' : '✕'
  toastMsg.textContent  = message

  // Auto-hide after 5 seconds
  clearTimeout(toast._timer)
  toast._timer = setTimeout(() => {
    toast.hidden = true
  }, 5000)
}