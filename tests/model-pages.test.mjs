import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { modelPages } from '../scripts/model-pages.mjs'

test('each model ships distinct static HTML, a preview image and a sitemap entry', () => {
  const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const plugin = modelPages()
  const bundle = { 'index.html': { type: 'asset', source: template } }
  plugin.generateBundle.handler.call(
    {
      emitFile(asset) {
        bundle[asset.fileName] = asset
      },
    },
    null,
    bundle,
  )
  const titles = new Set()
  const descriptions = new Set()
  for (const [route, year] of [
    ['', 2005],
    ['original/', 2001],
    ['classic/', 2007],
  ]) {
    const html = bundle[route + 'index.html'].source
    const url = 'https://jeantimex.github.io/ipod/' + route
    assert.equal(
      html,
      plugin.transformIndexHtml(template, {
        server: {},
        originalUrl: '/ipod/' + route + '?test=1',
      }),
    )
    assert.ok(!html.includes('__MODEL_'))
    assert.ok(html.includes('id="edition-year">' + year))
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    assert.ok(bundle['sitemap.xml'].source.includes('<loc>' + url + '</loc>'))
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    assert.equal(data.url, url)
    assert.ok(existsSync(new URL('../public/' + data.image.split('/').pop(), import.meta.url)))
    assert.ok(html.includes('name="description" content="' + data.description + '"'))
    titles.add(html.match(/<title>(.+)<\/title>/)[1])
    descriptions.add(data.description)
  }
  assert.equal(titles.size, 3)
  assert.equal(descriptions.size, 3)
})
