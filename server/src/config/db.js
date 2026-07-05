import { createClient } from '@supabase/supabase-js';
import env from './env.js';

if (!env.SUPABASE_URL || !env.SUPABASE_KEY) {
  console.error('❌ Supabase URL and Key are required');
  process.exit(1);
}

export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_KEY);

const connectDB = async () => {
  try {
    // Optionally test connection or just return
    // Supabase client handles connection on query
    console.log(`✅ Supabase configured`);
    return supabase;
  } catch (error) {
    console.error('❌ Supabase connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
