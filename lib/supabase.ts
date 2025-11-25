import { createClient } from '@supabase/supabase-js';

// Specific credentials for EduGhana OS Project
const supabaseUrl = 'https://ihmggspoomgsbfaitxgo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlobWdnc3Bvb21nc2JmYWl0eGdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNjI3MDcsImV4cCI6MjA3OTYzODcwN30.bfy1pKwGdJTXEuNwYGcaPlzAJfgXz6_ndzn_HHzUfLA';

export const isSupabaseConfigured = true;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);