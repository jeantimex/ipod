import { startViewer } from './studio/viewer'
const stage = document.getElementById('stage')!
const canvas = document.getElementById('scene') as HTMLCanvasElement
const startup = document.getElementById('startup')!
function revealViewer() {
  if (startup.classList.contains('ready')) return
  document.querySelector('main')!.inert = false
  startup.classList.add('ready')
  startup.addEventListener('animationend', (event) => {
    if (event.target === startup) startup.remove()
  })
}
const themeSwitch = document.getElementById('theme-switch') as HTMLButtonElement
let darkTheme = false
themeSwitch.onclick = () => {
  darkTheme = !darkTheme
  document.documentElement.dataset.theme = darkTheme ? 'dark' : 'light'
  themeSwitch.setAttribute('aria-checked', String(darkTheme))
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', darkTheme ? '#172744' : '#e3e9ef')
}
// Let the browser paint the startup screen before building the procedural meshes.
requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    try {
      startViewer(stage, canvas, () => darkTheme, revealViewer)
    } catch (error) {
      stage.textContent = '3D display unavailable · WebGL 2 required'
      revealViewer()
      console.error(error)
    }
  }),
)
