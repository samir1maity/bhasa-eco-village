import { NextRequest, NextResponse } from 'next/server'

export interface BookNowPayload {
  name: string
  email: string
  phone: string
  preferredVisitDate: string
  preferredVisitTime: string
  plotType: string
  budgetPerKatha: string
  preferredPlotSize: string
  siteVisitWhen: string
  message: string
}

const UPSTREAM_URL =
  process.env.BOOK_NOW_API_URL?.replace(/^["'\s]+|["'\s]+$/g, '').trim() ?? ''

const ERR = {
  NOT_CONFIGURED: 'Book Now API URL is not configured. Set BOOK_NOW_API_URL.',
  INVALID_JSON: 'Invalid JSON body',
  REQUIRED_FIELDS: 'Name, email, and phone are required',
  UPSTREAM: (status: number) => `Upstream error: ${status}`,
  UPSTREAM_403_HINT:
    ' Open the Web app URL once in a browser (logged in as the script owner), click Allow to authorize, then try again.',
  FETCH_FAILED: 'Failed to submit booking',
} as const

function json(body: object, status: number) {
  return NextResponse.json(body, { status })
}

function hasRequiredFields(body: BookNowPayload): boolean {
  return Boolean(body.name?.trim() && body.email?.trim() && body.phone?.trim())
}

export async function POST(request: NextRequest) {
  if (!UPSTREAM_URL) {
    return json({ error: ERR.NOT_CONFIGURED }, 500)
  }

  let body: BookNowPayload
  try {
    body = await request.json()
  } catch {
    return json({ error: ERR.INVALID_JSON }, 400)
  }

  if (!hasRequiredFields(body)) {
    return json({ error: ERR.REQUIRED_FIELDS }, 400)
  }

  try {
    const res = await fetch(UPSTREAM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'BhasaEcoVillage-BookNow/1.0',
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const is403 = res.status === 403
      const details = is403 ? undefined : (await res.text()).slice(0, 500)
      return json(
        {
          error: ERR.UPSTREAM(res.status) + (is403 ? ERR.UPSTREAM_403_HINT : ''),
          ...(details !== undefined && { details }),
        },
        502
      )
    }

    return json({ success: true }, 200)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return json({ error: ERR.FETCH_FAILED, details: message }, 502)
  }
}
