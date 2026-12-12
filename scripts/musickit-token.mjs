import { createPrivateKey, sign } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, relative, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'

const local = process.argv[2] === '--local'
const [team, kid, file] = process.argv.slice(local ? 3 : 2)
if (![team, kid].every((id) => /^[A-Z0-9]{10}$/.test(id ?? '')) || !file)
  throw new Error(
    `Usage: npm run ${local ? 'dev:musickit' : 'musickit:token'} -- TEAMID1234 KEYID12345 "path/to/AuthKey.p8"`,
  )
const root = fileURLToPath(new URL('../', import.meta.url))
const path = relative(root, resolve(file))
if (!path.startsWith('..') && !isAbsolute(path))
  throw new Error('Keep the private key outside the repository.')
const key = createPrivateKey(readFileSync(file))
if (key.asymmetricKeyDetails?.namedCurve !== 'prime256v1')
  throw new Error('Expected a MusicKit P-256 key.')
const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
const iat = Math.floor(Date.now() / 1000)
const exp = iat + (local ? 3600 : 90 * 86400)
const port = 5258
const origin = local ? `http://localhost:${port}` : 'https://jeantimex.github.io'
const payload =
  encode({ alg: 'ES256', kid }) + '.' + encode({ iss: team, iat, exp, origin: [origin] })
const signature = sign('sha256', Buffer.from(payload), { key, dsaEncoding: 'ieee-p1363' }).toString(
  'base64url',
)
if (local) {
  // This token lives only in the dev server process and expires in one hour.
  process.env.VITE_APPLE_MUSIC_LOCAL_TOKEN = payload + '.' + signature
  const { createServer } = await import('vite')
  const server = await createServer({ root, server: { host: 'localhost', port, strictPort: true } })
  await server.listen()
  server.printUrls()
  console.log(
    'Restart this command to renew the local token after ' + new Date(exp * 1000).toISOString(),
  )
} else {
  const env = resolve(root, '.env.production.local')
  const previous = existsSync(env) ? readFileSync(env, 'utf8') : ''
  const other = previous
    .split(/\r?\n/)
    .filter((line) => !/^\s*VITE_APPLE_MUSIC_TOKEN\s*=/.test(line))
    .join('\n')
    .trimEnd()
  writeFileSync(
    env,
    (other ? other + '\n' : '') + 'VITE_APPLE_MUSIC_TOKEN=' + payload + '.' + signature + '\n',
    { mode: 0o600 },
  )
  console.log(
    'Updated .env.production.local for https://jeantimex.github.io. Renew before ' +
      new Date(exp * 1000).toISOString(),
  )
}
