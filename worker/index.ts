import { DurableObject } from 'cloudflare:workers'

/** Best scores, keyed as in useHighScores (e.g. 'baguettris' or 'vueting-range:boss') */
type Scores = Record<string, number>

interface Env {
  SCORE_BOXES: DurableObjectNamespace<ScoreBox>
  SYNC_LIMIT: RateLimit
  CREATE_LIMIT: RateLimit
}

const KEEP_UNUSED_FOR = 365 * 24 * 60 * 60 * 1000
const MAX_BODY = 10_000
const MAX_SCORES = 100
const SCORE_KEY = /^[a-z0-9-]{1,40}(:[a-z0-9-]{1,40})?$/i

/** Holds the scores for one sync code, and deletes itself after a year without use */
export class ScoreBox extends DurableObject<Env> {
  async create(scores: Scores): Promise<Scores> {
    await this.ctx.storage.put('scores', scores)
    await this.renew()
    return scores
  }

  /** Keeps the higher of each score. Returns null if there's nothing under this code. */
  async merge(scores: Scores): Promise<Scores | null> {
    const saved = await this.ctx.storage.get<Scores>('scores')
    if (!saved) return null

    const merged = new Map(Object.entries(saved))
    for (const [key, score] of Object.entries(scores)) {
      if (!merged.has(key) && merged.size >= MAX_SCORES) continue
      merged.set(key, Math.max(score, merged.get(key) ?? 0))
    }

    const result = Object.fromEntries(merged)
    await this.ctx.storage.put('scores', result)
    await this.renew()
    return result
  }

  async remove() {
    await this.ctx.storage.deleteAlarm()
    await this.ctx.storage.deleteAll()
  }

  async alarm() {
    await this.ctx.storage.deleteAll()
  }

  private renew() {
    return this.ctx.storage.setAlarm(Date.now() + KEEP_UNUSED_FOR)
  }
}

// 32 characters, leaving out I, L, O and U, which are easily misread. Twelve of them make about
// a billion billion codes, so guessing one isn't practical.
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const CODE = new RegExp(`^[${ALPHABET}]{12}$`)

const newCode = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => ALPHABET[byte % 32]).join('')

/** The code sent with the request, forgiving case, dashes and lookalike letters */
function readCode(request: Request): string | null {
  const code = (request.headers.get('Authorization') ?? '')
    .replace(/^Bearer /i, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
  return CODE.test(code) ? code : null
}

async function readScores(request: Request): Promise<Scores | null> {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return null
  try {
    const text = await request.text()
    if (text.length > MAX_BODY) return null
    const { scores } = JSON.parse(text)
    if (typeof scores !== 'object' || scores === null || Array.isArray(scores)) return null

    const entries = Object.entries(scores)
    const valid = entries.every(
      ([key, score]) =>
        SCORE_KEY.test(key) &&
        typeof score === 'number' &&
        score >= 0 &&
        score <= Number.MAX_SAFE_INTEGER,
    )
    return valid && entries.length <= MAX_SCORES ? (scores as Scores) : null
  } catch {
    return null
  }
}

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

/**
 * /api/sync, with the sync code sent as `Authorization: Bearer <code>`
 *   POST   { scores }  starts a new code
 *   PUT    { scores }  combines scores with the ones saved under the code
 *   DELETE             deletes the code and its scores
 */
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/sync') return reply(404, { error: 'Not found' })

    const { method } = request
    if (!['POST', 'PUT', 'DELETE'].includes(method)) {
      return reply(405, { error: 'Method not allowed' })
    }

    const limiter = method === 'POST' ? env.CREATE_LIMIT : env.SYNC_LIMIT
    const key = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    if (!(await limiter.limit({ key })).success) return reply(429, { error: 'Too many requests' })

    if (method === 'DELETE') {
      const code = readCode(request)
      if (!code) return reply(404, { error: 'Unknown code' })
      await env.SCORE_BOXES.getByName(code).remove()
      return reply(200, {})
    }

    const scores = await readScores(request)
    if (!scores) return reply(400, { error: 'Invalid scores' })

    if (method === 'POST') {
      const code = newCode()
      return reply(201, { code, scores: await env.SCORE_BOXES.getByName(code).create(scores) })
    }

    const code = readCode(request)
    const merged = code && (await env.SCORE_BOXES.getByName(code).merge(scores))
    return merged ? reply(200, { code, scores: merged }) : reply(404, { error: 'Unknown code' })
  },
} satisfies ExportedHandler<Env>
