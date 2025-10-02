import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  "https://drknyfechjtuociidmri.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRya255ZmVjaGp0dW9jaWlkbXJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzNzk4OTgsImV4cCI6MjA3NDk1NTg5OH0.s97CO15xMSlgSeekFCUosn6afZZuOT5eQVsFP8tJ-Cw"
)

export default supabase

