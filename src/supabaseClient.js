import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ibrhaqkvvfvggotpgmdy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlicmhhcWt2dmZ2Z2dvdHBnbWR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NTg1MDQsImV4cCI6MjA4NjMzNDUwNH0.RliBB77wvpDhA8HaAkQM9xyMPONIhyTBAaBD0zxCv_0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)