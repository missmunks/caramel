const { createClient } = require('@supabase/supabase-js')

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: 'ok' }
  }

  const SUPABASE_URL = process.env.SUPABASE_URL
  const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE env vars' })
    }
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE)

  if (event.httpMethod === 'GET') {
    const { data, error } = await supabase
      .from('rsvps')
      .select('name,count')
      .order('created_at', { ascending: true })
    if (error) {
      return { statusCode: 500, headers: corsHeaders, body: JSON.stringify({ error: error.message }) }
    }
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ rows: data }) }
  }

  if (event.httpMethod === 'POST') {
    try {
      const { name, count } = JSON.parse(event.body || '{}')
      if (!name) return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Name required' }) }
      const safeCount = Number(count) || 1
      const { error } = await supabase.from('rsvps').insert([{ name, count: safeCount }])
      if (error) throw error
      return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ ok: true }) }
    } catch (e) {
      return { statusCode: 500, headers: corsHeaders, body: JSON.stringify({ error: e.message }) }
    }
  }

  return { statusCode: 405, headers: corsHeaders, body: 'Method Not Allowed' }
}
