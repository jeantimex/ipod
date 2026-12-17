const site = 'https://jeantimex.github.io/ipod/'
const models = [
  {
    path: '',
    image: 'video',
    heading: 'iPod 3D',
    year: 2005,
    generation: '5th',
    title: 'iPod JS – 3D iPod Simulator in JavaScript and Three.js',
    name: 'iPod Video simulator',
    description:
      'Try a 3D iPod Video in your browser. Turn the click wheel, explore iPod OS menus, play music and videos, and try the games on the 2005 fifth-generation iPod.',
    feature:
      'Choose Music → Playlists → Songs From iPod Ads to hear a preview, or open Videos to watch a clip on the iPod screen. Try Extras → Games, then switch to the red click wheel of the U2 Special Edition.',
    alt: 'White fifth-generation iPod playing Take California in the 3D simulator',
  },
  {
    path: 'original/',
    image: 'original',
    heading: 'iPod',
    year: 2001,
    generation: '1st',
    title: 'Original iPod Simulator – 2001 Scroll Wheel in 3D | iPod JS',
    name: 'Original iPod simulator',
    description:
      'Turn the mechanical scroll wheel on a first-generation iPod in 3D. Browse playlists on the monochrome display and play song previews in your browser.',
    feature:
      'Turn the inner disc to highlight Playlists, then press the center button twice to open Songs From iPod Ads. The four outer buttons control playback and menus. Tilt the case to find the FireWire port and Hold switch.',
    alt: 'First-generation white iPod with a monochrome screen and mechanical scroll wheel',
  },
  {
    path: 'classic/',
    image: 'classic',
    heading: 'iPod classic',
    year: 2007,
    generation: '6th',
    title: 'iPod Classic Simulator – Cover Flow and iPod OS | iPod JS',
    name: 'iPod classic simulator',
    description:
      'Explore a 2007 iPod classic in 3D. Browse album covers in Cover Flow, navigate split-screen menus, and play music with the click wheel in this Three.js simulator.',
    feature:
      'Choose Music → Cover Flow and turn the click wheel to flip through album covers. Press the center button to see the tracks on an album. Return to Music and browse the split-screen menus to see the artwork change.',
    alt: 'Silver sixth-generation iPod classic displaying album artwork in Cover Flow',
  },
]

function render(template, model) {
  const url = site + model.path
  const image = site + 'ipod-' + model.image + '.jpg'
  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: model.name,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'JavaScript and WebGL 2',
    url,
    image,
    description: model.description,
    author: { '@type': 'Person', name: 'jeantimex', url: 'https://github.com/jeantimex' },
    isAccessibleForFree: true,
  }
  const meta = [
    ['og:type', 'website'],
    ['og:site_name', 'iPod JS'],
    ['og:title', model.title],
    ['og:description', model.description],
    ['og:url', url],
    ['og:image', image],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    ['og:image:alt', model.alt],
  ]
    .map(([key, value]) => `<meta property="${key}" content="${value}" />`)
    .join('\n    ')
  const head = `<title>${model.title}</title>
    <meta name="description" content="${model.description}" />
    <meta name="robots" content="max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    ${meta}
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(app)}</script>`
  return template
    .replace('<title>__MODEL_TITLE__</title>', head)
    .replace('__MODEL_HEADING__', model.heading)
    .replace('__MODEL_YEAR__', model.year)
    .replace('__MODEL_GENERATION__', model.generation)
    .replace('__MODEL_GUIDE__', model.name)
    .replace('__MODEL_FEATURE__', model.feature)
}

export function modelPages() {
  return {
    name: 'model-pages',
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html
      const path = new URL(ctx.originalUrl ?? ctx.path, 'http://localhost').pathname
        .replace(/index\.html$/, '')
        .replace(/\/?$/, '/')
      return render(html, models.find((m) => m.path && path.endsWith('/' + m.path)) ?? models[0])
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') this.error('Missing iPod entry page')
        const template = String(page.source)
        for (const model of models) {
          const source = render(template, model)
          if (!model.path) page.source = source
          else this.emitFile({ type: 'asset', fileName: model.path + 'index.html', source })
        }
        const links = models.map((m) => `  <url><loc>${site + m.path}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${links}
</urlset>
`,
        })
      },
    },
  }
}
