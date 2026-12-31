/* Draws each game's name in the same lettering as its button image.
 Load it with the game's name: <script src="../shared/game-title.js" data-game="vue-dive"></script>
 GameTitle.draw(ctx, x, y, width) draws it centred on a canvas. It returns false if the font can't be used.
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
  // The fonts (WOFF2, only the letters needed), kept in here so they're ready before the first frame.
  // As separate files they arrived late, and a plain title flashed up first.
  const FONTS = {
    'carrion-camping': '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',
    'sole-destroying': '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',
    'baguettris': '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',
    'yappy-nerd': 'd09GMgABAAAAAAXEABAAAAAAClwAAAVsAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4FaHBgGYABkCAIJgmEREAqEYIQNCxQAATYCJAMkBCAFhWIHIAwHG9wIyMTnH8/6+4J6xCxeBs50tHLbkfp3knU1VlfMh/U+6MGH1ZP//17VZGssAVmCgzgC/9/M9+/PmqNrUrEnQh1W2sO6BQpSKgBXqWa21W0LgRPx4Dr/exoIABsWoQik1zfaDwsEWKb+INQTGn5mcZeGAM4sW8BhmPXjM7AbZpgB4zBWuhkPG69iq/Ejtn9hnHe32QzEg1UOBFw8ghzMZpGHCJMcF0BAwMP01sb/z2RIlTQZyQalygsSOQNiQpwUE+EhqccW/kEEye9BMKJ/53EQ9gO5AGoCf9KGRrcH60GhiVdErgDMc+RvMGcbAXFSRBig+QH5084DSAQfg2IiBDSpcCxi391FsQFuNKAJLdAM40nNdYPxifGE8Zhxn3GvcY9xu/tFVt+qgKGollmb1DsIOU27nxhHmGvhHVZ+5w6FkSJK3V0uRnYpjCtipEBWGF9EPYzP9rSomRrVqV4d1KmHdvqCTMg+Ht2iZoZ0zUkZWtUus9+rymy9Ji1bQ5q2UmGCF3zBoWvw0m7H/G5aq0QUJhbVfp3PaVKbVbbfJbH1Lk2SZepmjzep7HGXJGuawkzx66DUvacrNaYcc8VUoDCL61NaVbZeYtB0/e6CTJnt13VJz9RIy+NT7ycwNNaPMT7bfT/Z3/Q2tT9TlvCoTDlT1iRZcynMWlTbqrpdkixQKT6o4pZYuA2jyMKAdc+NJ3bFucJL8kyxgFwlZcnx+RY+wRFnS4uRYqzhXZttXn94YHKLGt4/szrEps8tDc/P20+eFZJdV8/JPNuem/9QZnhmxrvLG6Xu8trtMzPeyXB4srd7myMc6NrpaqaXcxx4r21+rs0lTTccmLPpd2ep555sP3n+tbs4Q15t1xav6pgn7ryRaLBPgsY/fX4+PLrNsbM7oG1tweaf1q365PPSTyKlqV9UFEqOq/trt1ZvRQ2ffkrlx/tvu2PPW00/5ux1asLn5Jm1fRlfLxg5/aeTbr1y1zcXviWmBpbXtRU/kdtzv2+1R83pTcPa0FXidut95u3XJ1n3FCQtKbRaz/ybiX2Ot4XeJR8ncuJVUJdcJBypsztTZgs/e5Jz67+laK/FXI86/knfinODA8fqLyq5NrkRb775BXmGfEmmyG9ieF+2kX28/sLUU5ZMNrUNlJ320PSGhqp1Sc9W2DPfSI/O2piy+nvUjTzdkL53RddWbX3eD9c/0XbhjWE+7vLbhM8sT4mfkWH+E3HYnXZMPh5/iqlmeGbt1Xv8Dz12SUGy+8mNC5REb2LMSGqhmuRRiirReqQm20gbetfet/CLyLrG2yO3A0BPeNpG+eDjb+2MWf2Hxd6xhF9Y8mElOHG28OU3DSlSYakzR6oMcsQhhl7jwJZR42Hjaktdqy5ZyRnA9hCRMz4WbkQRPytuFK9EvvA0lgrvoFB4Dw4X7VYchBmBfg9WaOscmZEdhSQsaLckRLBmyQ6y6EohmkpMkHOIxt9yHqvxsFxAHs6Ri0jHtNyEHHhJtHkz0IlRjGIQK+GEExPrYjF8GKSXBNCJEIoxgGF0wIledCGAEPoxQhTanahDNTb1gKR1frOCMhSjBHUYQwA96GK8ZBSVGMMUFLQghA6MoRc+DGMzQiAjaB9APyhK3U0vQalbKyVtdB77t1iFDWiEGx6sCnmRu2WFdvImDGAQUxhGFzry6SSKPASQD4qyUMsloPDHCzcy0JcObg08QarCXRgJgUwo7GERF+GGkQLCAV/DffCdMeC3IR1lL6qR78fOG9CLXtAY4MgdxBPyrzqOEIKs4Dh8EsIq+tGLkFkeQz+CHEKBnc/rN5StlZbYegrY/71iRNUMLPYx2ofernhfMGzIw0o/GLqEUwEA',
    'vue-dive': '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',
    'vueting-range': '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',
  }
  const game = document.currentScript.dataset.game
  const style = STYLES[game]
  const FONT = 'GameTitle'
  const PAD = 34 // room around the letters for the outline and shadow
  let ready = false
  let failed = false // the games fall back to their plain titles
  let whenReady = [] // headings waiting for the font
  function use(font) {
    document.fonts.add(font)
    ready = true
    whenReady.forEach((fn) => fn())
    whenReady = []
  }
  try {
    const bytes = Uint8Array.from(atob(FONTS[game]), (c) => c.charCodeAt(0))
    const font = new FontFace(FONT, bytes)
    // Usually usable straight away, but some browsers take a moment
    if (font.status === 'loaded') use(font)
    else font.load().then(use).catch(fail)
  } catch (_) {
    fail()
  }
  function fail() {
    failed = true
    whenReady.forEach((fn) => fn())
    whenReady = []
  }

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
      if (failed) return false
      if (!ready) return true // nothing for a moment is better than a flash of the plain title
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
      const show = () => {
        h1.style.visibility = ''
        if (failed || h1.querySelector('canvas')) return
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
      }
      if (ready || failed) return show()
      h1.style.visibility = 'hidden'
      whenReady.push(show)
    },
  }
})()
