import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://neyzlbqhmujdzbjgxigg.supabase.co';  
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5leXpsYnFobXVqZHpiamd4aWdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU2NjQ0MDksImV4cCI6MjA2MTI0MDQwOX0.yAaHUFgQlPuluFJghHhD3Ez_c9X2_razn29qve1weN4';                  

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
