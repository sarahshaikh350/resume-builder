
import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL = 'https://peyeypuwiywadkaybibe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_v_0K3Ax7ORn9Z1ebaXVq-w_HlSZY-eD';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
