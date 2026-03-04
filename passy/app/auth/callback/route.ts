import { NextResponse } from 'next/server'
import { createClient } from '../../../lib/supabase/server'

export async function GET(request: Request) {
    const requestUrl = new URL(request.url)
    const code = requestUrl.searchParams.get('code')
    const next = requestUrl.searchParams.get('next') ?? '/planner'

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error) {
            // Check if user has an existing event — if not, send to onboarding
            const { data: events } = await supabase
                .from('events')
                .select('id')
                .limit(1)

            const hasEvent = events && events.length > 0
            const destination = hasEvent ? next : '/onboarding'

            return NextResponse.redirect(`${requestUrl.origin}${destination}`)
        }
    }

    return NextResponse.redirect(`${requestUrl.origin}/login?error=true`)
}

