import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { status: 'skipped', reason: 'Supabase not configured', timestamp: new Date().toISOString() },
      { status: 200 }
    );
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    // Simple query to keep the Supabase project alive
    const { count, error } = await supabase
      .from('leads')
      .select('*', { count: 'exact', head: true });

    if (error) {
      // Even if the table doesn't exist, the connection keeps Supabase alive
      return NextResponse.json({
        status: 'pinged',
        note: error.message,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      status: 'ok',
      leads: count,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { status: 'error', message: String(err), timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}
