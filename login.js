// ─────────────────────────────────────────────
//  Supabase Login — login.js
// ─────────────────────────────────────────────

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// ── Supabase Config ───────────────────────────
const SUPABASE_URL     = 'https://mxtoeumnaciwrojekqar.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14dG9ldW1uYWNpd3JvamVrcWFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzQxMzAsImV4cCI6MjA3NjMxMDEzMH0.l9GrxbS7rAPNBjWYJ0tUdDgly_hLogY9FYr6c59lBzQ'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ── DOM Refs ──────────────────────────────────
const emailInput = document.getElementById('email')
const pwInput    = document.getElementById('password')
const submitBtn  = document.getElementById('submit-btn')
const btnLabel   = document.getElementById('btn-label')
const btnSpinner = document.getElementById('btn-spinner')
const emailError = document.getElementById('email-error')
const pwError    = document.getElementById('pw-error')
const toast      = document.getElementById('toast')
const toastMsg   = document.getElementById('toast-msg')
const toastIcon  = document.getElementById('toast-icon')
const togglePw   = document.getElementById('toggle-pw')
const eyeIcon    = document.getElementById('eye-icon')


// ── Password Toggle ───────────────────────────
togglePw.addEventListener('click', () => {
  const isHidden = pwInput.type === 'password'
  pwInput.type = isHidden ? 'text' : 'password'
  eyeIcon.innerHTML = isHidden
    ? `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
       <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
       <line x1="1" y1="1" x2="23" y2="23"/>`
    : `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
       <circle cx="12" cy="12" r="3"/>`
})

// ── Clear errors on type ──────────────────────
emailInput.addEventListener('input', () => clearError(emailInput, emailError))
pwInput.addEventListener('input',    () => clearError(pwInput, pwError))

// ── Submit ────────────────────────────────────
submitBtn.addEventListener('click', handleLogin)
pwInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleLogin() })

async function handleLogin() {
  const email    = emailInput.value.trim()
  const password = pwInput.value

  // Validate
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
  }
  if (hasError) return

  // Loading
  setLoading(true)

  // Supabase login
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  setLoading(false)

  if (error) {
    // Friendly error messages
    if (error.message.includes('Invalid login')) {
      showToast('error', 'Incorrect email or password.')
    } else if (error.message.includes('Email not confirmed')) {
      showToast('error', 'Please confirm your email first.')
    } else {
      showToast('error', error.message)
    }
    return
  }

  // Success → redirect to dashboard
  showToast('success', 'Signed in! Redirecting...')
  setTimeout(() => {
    window.location.href = 'dashboard.html'
  }, 1000)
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
  submitBtn.disabled = loading
  btnLabel.hidden    = loading
  btnSpinner.hidden  = !loading
}

function showToast(type, message) {
  toast.hidden          = false
  toast.className       = `toast toast-${type}`
  toastIcon.textContent = type === 'success' ? '✓' : '✕'
  toastMsg.textContent  = message
  clearTimeout(toast._timer)
  toast._timer = setTimeout(() => { toast.hidden = true }, 5000)
}