// Rockbox's iPod Video reports clockwise positions 0–95 and recognizes a
// scroll at four counts from the last accepted position (not the last sample).
// https://github.com/Rockbox/rockbox/blob/7f33032/firmware/target/arm/ipod/button-clickwheel.c
export class WheelScroll {
  constructor(private readonly countsPerStep = 4) {}
  private position: number | undefined
  private touched = false
  private lastScroll = 0
  private direction = 0
  private velocity = 0

  lift() {
    this.touched = false
  }

  reset() {
    this.position = undefined
    this.direction = this.velocity = 0
    this.lift()
  }

  sample(angle: number, milliseconds: number) {
    // atan2 here starts at three o'clock. The wheel sensor starts at twelve.
    const position = (Math.round((angle * 48) / Math.PI) + 120) % 96
    const now = Math.round(milliseconds * 1000)
    const elapsed = now - this.lastScroll
    if (!this.touched && elapsed > 150_000) this.reset()
    this.touched = true
    if (this.position === undefined) {
      this.position = position
      return 0
    }
    let delta = position - this.position
    if (delta > 48) delta -= 96
    if (delta < -48) delta += 96
    if (Math.abs(delta) < this.countsPerStep) return 0

    const direction = Math.sign(delta)
    const countsPerSecond = elapsed > 0 ? Math.floor((1_000_000 * Math.abs(delta)) / elapsed) : 0
    const speed = Math.floor((countsPerSecond * 360) / 96)
    this.velocity = Math.min(0xffffff, Math.floor((15 * this.velocity + speed) / 16))
    if (direction !== this.direction || elapsed > 250_000) this.velocity = 0
    this.direction = direction
    this.position = position
    this.lastScroll = now

    // iPod Video list acceleration: 270 degrees/s, fourth-power curve.
    // Match the driver's integer scaling and unsigned 32-bit arithmetic.
    const v = (Math.floor(65536 / 270) * this.velocity) >>> 12
    const square = Math.imul(v, v)
    const items = (Math.imul(square, square) + 32768) >>> 16
    return direction * Math.max(1, items)
  }
}
