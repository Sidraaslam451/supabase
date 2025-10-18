
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mxtoeumnaciwrojekqar.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14dG9ldW1uYWNpd3JvamVrcWFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzQxMzAsImV4cCI6MjA3NjMxMDEzMH0.l9GrxbS7rAPNBjWYJ0tUdDgly_hLogY9FYr6c59lBzQ"
const supabase = createClient(supabaseUrl, supabaseKey)


const email = document.getElementById("email").value
const password = document.getElementById("password").value
const button = document.getElementById("submit")

button.addEventListener("click", function )
    
