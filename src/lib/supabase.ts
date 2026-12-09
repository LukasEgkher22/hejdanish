// Connection to the Supabase project that stores accounts and synced progress.
// Both values are public by design: the publishable key only allows what the database's row level
// security rules allow (see supabase/schema.sql), i.e. each user reads and writes their own progress.

import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://mutzikukztwiqrayjkyt.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_3zebGW_NwCK0h0X7PemS_g_WJW0Jcya'

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
