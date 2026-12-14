import { createAdminClient } from '../../../lib/supabase-server'

// 每次呼叫都要真的執行，不可在部署時被快取成靜態結果
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const supabase = createAdminClient()
    // supabase-js 查詢失敗不會 throw，必須自己檢查 error
    const { error } = await supabase.from('licenses').select('id').limit(1)
    if (error) throw new Error(error.message)
    return Response.json({ ok: true, time: new Date().toISOString() })
  } catch (e) {
    console.error('keepalive failed:', e)
    return Response.json({ ok: false, time: new Date().toISOString() }, { status: 500 })
  }
}
