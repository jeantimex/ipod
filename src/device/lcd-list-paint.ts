// Paint the standard list body into the existing LCD bitmap. Keeping the HTML
// rows as the layout source preserves fonts, translated labels and scroll position.
export function paintList(ctx: CanvasRenderingContext2D, list: HTMLElement, track: HTMLElement) {
  const style = getComputedStyle(list)
  const top = list.offsetTop
  const width = list.offsetWidth
  const rowHeight = list.firstElementChild!.clientHeight
  ctx.save()
  ctx.fillStyle = getComputedStyle(list.closest('.ipod-lcd')!).backgroundColor
  ctx.fillRect(0, top, ctx.canvas.width, ctx.canvas.height - top)
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  ctx.textBaseline = 'middle'
  for (const child of Array.from(list.children)) {
    const row = child as HTMLElement
    const y = row.offsetTop
    const selected = row.classList.contains('selected')
    if (selected) {
      const gradient = ctx.createLinearGradient(0, y, 0, y + rowHeight)
      gradient.addColorStop(0, '#6eb6f8')
      gradient.addColorStop(1, '#2371ce')
      ctx.fillStyle = gradient
      ctx.fillRect(0, y, width, rowHeight)
    }
    ctx.fillStyle = selected ? 'white' : style.color
    const mid = y + rowHeight / 2
    const value = row.querySelector<HTMLElement>('.lcd-setting-value')
    const arrow = row.querySelector('.lcd-menu-arrow')
    const right = value ? value.offsetLeft : width - (arrow ? 38 : 14)
    ctx.save()
    ctx.beginPath()
    ctx.rect(14, y, Math.max(0, right - 14), rowHeight)
    ctx.clip()
    ctx.fillText(row.firstChild?.textContent ?? '', 14, mid)
    ctx.restore()
    if (value) ctx.fillText(value.textContent ?? '', value.offsetLeft, mid)
    if (arrow) {
      ctx.beginPath()
      ctx.moveTo(width - 28, mid - 8)
      ctx.lineTo(width - 20, mid)
      ctx.lineTo(width - 28, mid + 8)
      ctx.lineWidth = 4
      ctx.strokeStyle = ctx.fillStyle
      ctx.stroke()
    }
  }
  if (!track.hidden) {
    const right = ctx.canvas.width
    const background = ctx.createLinearGradient(width, 0, right, 0)
    background.addColorStop(0, '#b8c1ca')
    background.addColorStop(0.17, '#dbe2e8')
    background.addColorStop(1, '#eaf0f4')
    ctx.fillStyle = background
    ctx.fillRect(width, top, right - width, track.offsetHeight)
    const thumb = track.firstElementChild as HTMLElement
    const highlight = ctx.createLinearGradient(width, 0, right, 0)
    highlight.addColorStop(0, '#6388ae')
    highlight.addColorStop(0.09, '#77a3cf')
    highlight.addColorStop(0.24, '#b9d8ef')
    highlight.addColorStop(0.36, '#89b5df')
    highlight.addColorStop(0.6, '#7caddd')
    highlight.addColorStop(1, '#94bfe9')
    ctx.fillStyle = highlight
    ctx.fillRect(width, top + thumb.offsetTop, right - width, thumb.offsetHeight)
  }
  ctx.restore()
}
