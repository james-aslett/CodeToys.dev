/* Draws each game's name in the same lettering as its button image.
 Load it with the game's name: <script src="../shared/game-title.js" data-game="vue-dive"></script>
 GameTitle.draw(ctx, x, y, width) draws it centred on a canvas. It returns false until the font has loaded.
 GameTitle.heading(h1) puts it in a heading, keeping the text for screen readers. */
;(() => {
  const STYLES = {
    // lines: [text, width]. fill: colours from top to bottom
    'carrion-camping': {
      lines: [['CARRION', 385], ['CAMPING', 385]], gap: 16, rot: -0.035, edge: 9, deep: 9, dark: '#120a04', rim: '#1f4a0c',
      fill: [[0, '#eaff7a'], [0.5, '#9be82b'], [1, '#3f9a12']],
    },
    'sole-destroying': {
      lines: [['SOLE', 300], ['DESTROYING', 520]], gap: 22, rot: -0.05, edge: 14, deep: 9, slant: -0.6, dark: '#3b0710', rim: '#ffffff',
      fill: [[0, '#ff7a5c'], [0.45, '#f0283c'], [1, '#b3081f']],
    },
    baguettris: {
      lines: [['Baguettris', 462]], gap: 0, rot: -0.02, edge: 9, deep: 9, dark: '#1d0d05', rim: '#7a3c10',
      fill: [[0, '#fff1b8'], [0.45, '#f6bf4f'], [1, '#c9771f']],
    },
    'yappy-nerd': {
      lines: [['YAPPY', 400], ['NERD', 340]], gap: 20, rot: 0.045, edge: 12, deep: 10, dark: '#0b1430', rim: '#ffffff',
      fill: [[0, '#8ff4ff'], [0.5, '#1fc8f5'], [1, '#0a7fd0']],
    },
    'vue-dive': {
      lines: [['Vue Dive', 480]], gap: 0, rot: 0, edge: 11, deep: 8, dark: '#3a0a4a', rim: '#ffffff',
      fill: [[0, '#ffb3dc'], [0.45, '#ff4fa8'], [1, '#d41a7f']],
    },
    'vueting-range': {
      lines: [['VUETING RANGE', 870]], gap: 0, rot: 0, edge: 9, deep: 9, join: 'miter', dark: '#14082e', rim: '#7a1238',
      fill: [[0, '#ffe45c'], [0.34, '#ffe45c'], [0.34, '#ffb01f'], [0.67, '#ffb01f'], [0.67, '#ff6a1f'], [1, '#ff6a1f']],
    },
  }
  const script = document.currentScript
  const game = script.dataset.game
  const style = STYLES[game]
  const FONT = 'GameTitle'
  const PAD = 34 // room around the letters for the outline and shadow
  let ready = false
  const loaded = new FontFace(FONT, `url(${new URL(`fonts/${game}.woff2`, script.src)})`).load().then(
    (font) => {
      document.fonts.add(font)
      ready = true
    },
    () => {}, // the games fall back to their plain titles
  )

  // Render the lettering at a scale (pixels per unit of the widths above), keeping the last few sizes
  const cache = new Map()
  function render(scale) {
    if (cache.has(scale)) return cache.get(scale)
    const cv = document.createElement('canvas')
    const c = cv.getContext('2d')
    const lines = style.lines.map(([text, width]) => {
      c.font = `100px ${FONT}`
      let m = c.measureText(text)
      const size = (100 * width) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
      c.font = `${size}px ${FONT}`
      m = c.measureText(text)
      return {
        text, size, width,
        up: m.actualBoundingBoxAscent,
        down: m.actualBoundingBoxDescent,
        x: m.actualBoundingBoxLeft,
      }
    })
    const w = Math.max(...lines.map((l) => l.width)) + PAD * 2
    const h = lines.reduce((sum, l) => sum + l.up + l.down, 0) + style.gap * (lines.length - 1) + PAD * 2
    cv.width = Math.ceil(w * scale)
    cv.height = Math.ceil(h * scale)
    c.scale(scale, scale)
    c.lineJoin = style.join || 'round'
    let y = PAD
    for (const l of lines) {
      l.x += (w - l.width) / 2
      l.y = y + l.up
      y += l.up + l.down + style.gap
    }
    const each = (fn) =>
      lines.forEach((l) => {
        c.font = `${l.size}px ${FONT}`
        fn(l)
      })
    c.strokeStyle = style.dark
    c.lineWidth = style.edge + 8
    for (let i = style.deep; i >= 0; i--) each((l) => c.strokeText(l.text, l.x + (style.slant || 0) * i, l.y + i))
    c.strokeStyle = style.rim
    c.lineWidth = style.edge
    each((l) => c.strokeText(l.text, l.x, l.y))
    each((l) => {
      const g = c.createLinearGradient(0, l.y - l.up, 0, l.y + l.down)
      style.fill.forEach(([at, colour]) => g.addColorStop(at, colour))
      c.fillStyle = g
      c.fillText(l.text, l.x, l.y)
    })
    if (cache.size > 5) cache.delete(cache.keys().next().value)
    const made = { cv, w, h, inner: w - PAD * 2 }
    cache.set(scale, made)
    return made
  }

  window.GameTitle = {
    draw(ctx, x, y, width) {
      if (!ready) return false
      const units = Math.max(...style.lines.map((l) => l[1]))
      const m = ctx.getTransform()
      // Rounded up in steps, so a title that grows or shrinks isn't redrawn on every frame
      const scale = Math.ceil(((width * Math.hypot(m.a, m.b)) / units) * 4) / 4
      const t = render(scale)
      const k = width / t.inner
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(style.rot)
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(t.cv, (-t.w * k) / 2, (-t.h * k) / 2, t.w * k, t.h * k)
      ctx.restore()
      return true
    },
    heading(h1, width) {
      loaded.then(() => {
        if (!ready || h1.querySelector('canvas')) return
        const units = Math.max(...style.lines.map((l) => l[1]))
        const t = render((width * Math.min(3, Math.max(2, devicePixelRatio || 1))) / units)
        const cv = document.createElement('canvas')
        cv.width = t.cv.width
        cv.height = t.cv.height
        cv.getContext('2d').drawImage(t.cv, 0, 0)
        cv.setAttribute('aria-hidden', 'true')
        const k = width / units
        // The padding is pulled back in, so the letters line up with the text below
        cv.style.cssText = `display:block;width:${t.w * k}px;max-width:calc(100% + ${PAD * k}px);margin:${-PAD * k * 0.5}px 0 ${-PAD * k * 0.5}px ${(style.edge / 2 + 4 - PAD) * k}px`
        h1.style.fontSize = '0' // hides the text but leaves it for screen readers
        h1.append(cv)
      })
    },
  }
})()
