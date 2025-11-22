const colorInput = document.getElementById('colorInput')
const photoInput = document.getElementById('photoInput')
const overlayInput = document.getElementById('overlayInput')
const hueInput = document.getElementById('hueInput')
const satInput = document.getElementById('satInput')
const brightInput = document.getElementById('brightInput')
const titleInput = document.getElementById('titleInput')
const titleSize = document.getElementById('titleSize')
const dateInput = document.getElementById('dateInput')
const locationInput = document.getElementById('locationInput')
const tagInput = document.getElementById('tagInput')
const alignInput = document.getElementById('alignInput')
const titleColor = document.getElementById('titleColor')
const detailColor = document.getElementById('detailColor')
const globalTextColor = document.getElementById('globalTextColor')
const applyGlobalText = document.getElementById('applyGlobalText')
const shadowInput = document.getElementById('shadowInput')
const downloadBtn = document.getElementById('downloadBtn')
const fontInput = document.getElementById('fontInput')
const templateGallery = document.getElementById('templateGallery')

const card = document.getElementById('card')
const cardImage = document.getElementById('cardImage')
const imageOverlay = document.getElementById('imageOverlay')
const cardTitle = document.getElementById('cardTitle')
const cardDate = document.getElementById('cardDate')
const cardLocation = document.getElementById('cardLocation')
const cardTag = document.getElementById('cardTag')

// Template definitions
const templates = {
  modern: {
    name: 'Modern Party',
    color: '#9d7dff',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    overlay: 0.25,
    hue: 0,
    saturation: 1,
    brightness: 1,
    title: 'Midnight Soirée',
    titleSize: 42,
    date: 'Sat • Dec 14 • 8:00 PM',
    location: 'The Atrium • Downtown',
    tag: 'Hosted by The Circle',
    font: 'Inter',
    align: 'center',
    titleColor: '#ffffff',
    detailColor: '#cfcfcf',
    shadow: 8
  },
  wedding: {
    name: 'Elegant Wedding',
    color: '#d4af37',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    overlay: 0.4,
    hue: 0,
    saturation: 0.8,
    brightness: 0.95,
    title: 'Emily & James',
    titleSize: 48,
    date: 'Saturday, June 15th • 4:00 PM',
    location: 'Rose Garden Estate',
    tag: 'Request the honor of your presence',
    font: 'Playfair Display',
    align: 'center',
    titleColor: '#faf0dc',
    detailColor: '#e8dcc0',
    shadow: 12
  },
  birthday: {
    name: 'Birthday Fun',
    color: '#ff6b9d',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    overlay: 0.35,
    hue: 0,
    saturation: 1.2,
    brightness: 1.1,
    title: "Sarah's 25th Birthday Bash!",
    titleSize: 38,
    date: 'Friday • Aug 20 • 7:30 PM',
    location: 'Skyline Rooftop Bar',
    tag: "Let's celebrate! 🎉",
    font: 'Poppins',
    align: 'center',
    titleColor: '#fff5f9',
    detailColor: '#ffe0ec',
    shadow: 10
  },
  corporate: {
    name: 'Corporate',
    color: '#2c5aa0',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    overlay: 0.5,
    hue: 0,
    saturation: 0.7,
    brightness: 0.9,
    title: 'Annual Leadership Summit 2024',
    titleSize: 36,
    date: 'Monday, October 10 • 9:00 AM',
    location: 'Grand Conference Center',
    tag: 'Innovation • Growth • Excellence',
    font: 'Montserrat',
    align: 'left',
    titleColor: '#e8f0f8',
    detailColor: '#c8dae8',
    shadow: 6
  },
  minimal: {
    name: 'Minimalist',
    color: '#1a1a1a',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    overlay: 0.15,
    hue: 0,
    saturation: 0.5,
    brightness: 1,
    title: 'Art Gallery Opening',
    titleSize: 44,
    date: 'Thu • Nov 3 • 6:00 PM',
    location: 'Modern Art Space',
    tag: 'Contemporary Visions',
    font: 'Raleway',
    align: 'center',
    titleColor: '#ffffff',
    detailColor: '#d0d0d0',
    shadow: 4
  }
}

// Apply template function
function applyTemplate(templateName) {
  const template = templates[templateName]
  if (!template) return

  // Update all inputs
  colorInput.value = template.color
  cardImage.src = template.image
  overlayInput.value = template.overlay
  hueInput.value = template.hue
  satInput.value = template.saturation
  brightInput.value = template.brightness
  titleInput.value = template.title
  titleSize.value = template.titleSize
  dateInput.value = template.date
  locationInput.value = template.location
  tagInput.value = template.tag
  fontInput.value = template.font
  alignInput.value = template.align
  titleColor.value = template.titleColor
  detailColor.value = template.detailColor
  shadowInput.value = template.shadow

  // Apply changes to card
  setAccent(template.color)
  imageOverlay.style.background = `rgba(0,0,0,${template.overlay})`
  updateFilter()
  cardTitle.textContent = template.title
  cardTitle.style.fontSize = `${template.titleSize}px`
  cardDate.textContent = template.date
  cardLocation.textContent = template.location
  cardTag.textContent = template.tag
  updateFont()
  updateAlignment()
  cardTitle.style.color = template.titleColor
  cardDate.style.color = template.detailColor
  cardLocation.style.color = template.detailColor
  cardTag.style.color = template.detailColor
  updateShadow()

  // Update active template in gallery
  document.querySelectorAll('.template-card').forEach(card => {
    card.classList.remove('active')
  })
  document.querySelector(`[data-template="${templateName}"]`).classList.add('active')
}

function setAccent(hex) {
  document.documentElement.style.setProperty('--accent', hex)
  const accent2 = blend(hex, '#6ea9ff', 0.35)
  document.documentElement.style.setProperty('--accent-2', accent2)
  card.style.background = `radial-gradient(120% 120% at 80% 0%, ${hex}40 0%, ${accent2}2E 30%, #111111 70%), #151515`
}

function blend(a, b, t) {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  const r = Math.round(ca.r + (cb.r - ca.r) * t)
  const g = Math.round(ca.g + (cb.g - ca.g) * t)
  const bl = Math.round(ca.b + (cb.b - ca.b) * t)
  return rgbToHex(r, g, bl)
}

function hexToRgb(hex) {
  const h = hex.replace('#','')
  const bigint = parseInt(h, 16)
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 }
}

function rgbToHex(r, g, b) {
  const toHex = n => n.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

colorInput.addEventListener('input', e => setAccent(e.target.value))

photoInput.addEventListener('change', e => {
  const file = e.target.files && e.target.files[0]
  if (!file) return
  const url = URL.createObjectURL(file)
  cardImage.src = url
  autoContrast()
})

overlayInput.addEventListener('input', e => {
  const v = parseFloat(e.target.value || '0')
  imageOverlay.style.background = `rgba(0,0,0,${v})`
})

function updateFilter() {
  const h = parseInt(hueInput.value || '0', 10)
  const s = parseFloat(satInput.value || '1')
  const b = parseFloat(brightInput.value || '1')
  const f = `hue-rotate(${h}deg) saturate(${s}) brightness(${b})`
  cardImage.style.filter = f
}

hueInput.addEventListener('input', updateFilter)
satInput.addEventListener('input', updateFilter)
brightInput.addEventListener('input', updateFilter)

titleInput.addEventListener('input', e => cardTitle.textContent = e.target.value || 'Midnight Soirée')
titleSize.addEventListener('input', e => cardTitle.style.fontSize = `${e.target.value || 42}px`)
dateInput.addEventListener('input', e => cardDate.textContent = e.target.value || 'Sat • Dec 14 • 8:00 PM')
locationInput.addEventListener('input', e => cardLocation.textContent = e.target.value || 'The Atrium • Downtown')
tagInput.addEventListener('input', e => cardTag.textContent = e.target.value || 'Hosted by The Circle')
function updateAlignment() {
  const v = alignInput.value
  const ta = v === 'left' ? 'left' : 'center'
  cardTitle.style.textAlign = ta
  cardDate.style.textAlign = ta
  cardLocation.style.textAlign = ta
  cardTag.style.textAlign = ta
}

function updateFont() {
  const font = fontInput.value
  cardTitle.style.fontFamily = `${font}, system-ui, -apple-system, Segoe UI`
  cardDate.style.fontFamily = `${font}, system-ui, -apple-system, Segoe UI`
  cardLocation.style.fontFamily = `${font}, system-ui, -apple-system, Segoe UI`
  cardTag.style.fontFamily = `${font}, system-ui, -apple-system, Segoe UI`
}

alignInput.addEventListener('change', updateAlignment)
fontInput.addEventListener('change', updateFont)
titleColor.addEventListener('input', e => cardTitle.style.color = e.target.value)
detailColor.addEventListener('input', e => {
  const c = e.target.value
  cardDate.style.color = c
  cardLocation.style.color = c
  cardTag.style.color = c
})

applyGlobalText.addEventListener('change', e => {
  const mode = e.target.value
  if (mode === 'on') {
    const c = globalTextColor.value
    cardTitle.style.color = c
    cardDate.style.color = c
    cardLocation.style.color = c
    cardTag.style.color = c
  } else {
    cardTitle.style.color = titleColor.value
    const c = detailColor.value
    cardDate.style.color = c
    cardLocation.style.color = c
    cardTag.style.color = c
  }
})

globalTextColor.addEventListener('input', e => {
  if (applyGlobalText.value === 'on') {
    const c = e.target.value
    cardTitle.style.color = c
    cardDate.style.color = c
    cardLocation.style.color = c
    cardTag.style.color = c
  }
})

function autoContrast() {
  const tmp = document.createElement('canvas')
  tmp.width = 32
  tmp.height = 32
  const tctx = tmp.getContext('2d')
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    tctx.drawImage(img, 0, 0, 32, 32)
    const data = tctx.getImageData(0, 0, 32, 32).data
    let sum = 0
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i+1], b = data[i+2]
      sum += 0.2126*r + 0.7152*g + 0.0722*b
    }
    const avg = sum / (32*32)
    const textIsLight = avg < 128
    const c = textIsLight ? '#ffffff' : '#111111'
    if (applyGlobalText.value === 'on') {
      cardTitle.style.color = c
      cardDate.style.color = c
      cardLocation.style.color = c
      cardTag.style.color = c
    }
  }
  img.src = cardImage.src
}

function updateShadow() {
  const blur = parseInt(shadowInput.value || '0', 10)
  const s = `0 0 ${blur}px rgba(0,0,0,0.85)`
  cardTitle.style.textShadow = s
  cardDate.style.textShadow = s
  cardLocation.style.textShadow = s
  cardTag.style.textShadow = s
}

shadowInput.addEventListener('input', updateShadow)

cardImage.crossOrigin = 'anonymous'

downloadBtn.addEventListener('click', async () => {
  const W = 1200
  const H = 1500
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
  const accent2 = getComputedStyle(document.documentElement).getPropertyValue('--accent-2').trim()
  const rad = 44
  drawRoundedRect(ctx, 0, 0, W, H, rad)
  const grad = ctx.createRadialGradient(W*0.8, 0, 0, W*0.8, 0, Math.max(W,H))
  grad.addColorStop(0, hexWithAlpha(accent, 0.25))
  grad.addColorStop(0.3, hexWithAlpha(accent2, 0.18))
  grad.addColorStop(0.7, '#111111')
  ctx.fillStyle = grad
  ctx.fill()
  try {
    const h = parseInt(hueInput.value || '0', 10)
    const s = parseFloat(satInput.value || '1')
    const b = parseFloat(brightInput.value || '1')
    ctx.filter = `hue-rotate(${h}deg) saturate(${s}) brightness(${b})`
    await drawImageCover(ctx, cardImage.src, 10, 10, W-20, H-20, rad-6)
    ctx.filter = 'none'
    const ov = parseFloat(overlayInput.value || '0')
    if (ov > 0) {
      ctx.save()
      drawRoundedRect(ctx, 10, 10, W-20, H-20, rad-6)
      ctx.fillStyle = `rgba(0,0,0,${ov})`
      ctx.fill()
      ctx.restore()
    }
  } catch (_) {}
  const cardRect = card.getBoundingClientRect()
  const sX = W / cardRect.width
  const sY = H / cardRect.height
  const blur = parseInt(shadowInput.value || '0', 10)
  ctx.shadowColor = 'rgba(0,0,0,0.85)'
  ctx.shadowBlur = blur
  const tcolor = applyGlobalText.value === 'on' ? globalTextColor.value : titleColor.value
  const dcolor = applyGlobalText.value === 'on' ? globalTextColor.value : detailColor.value
  const align = alignInput.value === 'left' ? 'left' : 'center'
  ctx.textAlign = align
  ctx.textBaseline = 'top'
  const titleStyle = getComputedStyle(cardTitle)
  const dateStyle = getComputedStyle(cardDate)
  const locStyle = getComputedStyle(cardLocation)
  const tagStyle = getComputedStyle(cardTag)
  const titleSizePx = parseFloat(titleStyle.fontSize) * sY
  const dateSizePx = parseFloat(dateStyle.fontSize) * sY
  const locSizePx = parseFloat(locStyle.fontSize) * sY
  const tagSizePx = parseFloat(tagStyle.fontSize) * sY
  const selectedFont = fontInput.value
  ctx.fillStyle = tcolor
  ctx.font = `${titleStyle.fontWeight} ${titleSizePx}px ${selectedFont}, system-ui, -apple-system, Segoe UI`
  const titleRect = cardTitle.getBoundingClientRect()
  const titleX = align === 'left' ? (titleRect.left - cardRect.left) * sX : ((titleRect.left - cardRect.left) + titleRect.width/2) * sX
  const titleY = (titleRect.top - cardRect.top) * sY
  const titleLH = getLineHeight(titleStyle, parseFloat(titleStyle.fontSize)) * sY
  drawWrappedText(ctx, cardTitle.textContent || 'Midnight Soirée', titleX, titleY, titleRect.width * sX, titleLH)
  ctx.fillStyle = dcolor
  ctx.font = `${dateStyle.fontWeight} ${dateSizePx}px ${selectedFont}, system-ui, -apple-system, Segoe UI`
  const dateRect = cardDate.getBoundingClientRect()
  const dateX = align === 'left' ? (dateRect.left - cardRect.left) * sX : ((dateRect.left - cardRect.left) + dateRect.width/2) * sX
  const dateY = (dateRect.top - cardRect.top) * sY
  const dateLH = getLineHeight(dateStyle, parseFloat(dateStyle.fontSize)) * sY
  drawWrappedText(ctx, cardDate.textContent || 'Sat • Dec 14 • 8:00 PM', dateX, dateY, dateRect.width * sX, dateLH)
  ctx.font = `${locStyle.fontWeight} ${locSizePx}px ${selectedFont}, system-ui, -apple-system, Segoe UI`
  const locRect = cardLocation.getBoundingClientRect()
  const locX = align === 'left' ? (locRect.left - cardRect.left) * sX : ((locRect.left - cardRect.left) + locRect.width/2) * sX
  const locY = (locRect.top - cardRect.top) * sY
  const locLH = getLineHeight(locStyle, parseFloat(locStyle.fontSize)) * sY
  drawWrappedText(ctx, cardLocation.textContent || 'The Atrium • Downtown', locX, locY, locRect.width * sX, locLH)
  ctx.font = `${tagStyle.fontWeight} ${tagSizePx}px ${selectedFont}, system-ui, -apple-system, Segoe UI`
  const tagRect = cardTag.getBoundingClientRect()
  const tagX = align === 'left' ? (tagRect.left - cardRect.left) * sX : ((tagRect.left - cardRect.left) + tagRect.width/2) * sX
  const tagY = (tagRect.top - cardRect.top) * sY
  const tagLH = getLineHeight(tagStyle, parseFloat(tagStyle.fontSize)) * sY
  drawWrappedText(ctx, cardTag.textContent || 'Hosted by The Circle', tagX, tagY, tagRect.width * sX, tagLH)
  ctx.shadowBlur = 0
  ctx.save()
  drawRoundedRect(ctx, 0, 0, W, H, rad)
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()
  const a = document.createElement('a')
  a.href = canvas.toDataURL('image/png')
  a.download = 'invite.png'
  a.click()
})

function drawText(ctx, text, x, y) {
  ctx.fillText(text, x, y)
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(/\s+/)
  let line = ''
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + ' ' + words[i] : words[i]
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, y)
      line = words[i]
      y += lineHeight
    } else {
      line = testLine
    }
  }
  if (line) ctx.fillText(line, x, y)
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function hexWithAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex)
  return `rgba(${r},${g},${b},${alpha})`
}

function getLineHeight(style, fontSizePx) {
  const lh = parseFloat(style.lineHeight)
  if (Number.isFinite(lh)) return lh
  return fontSizePx * 1.25
}

function drawImageToCanvas(ctx, src, x, y, w, h, r) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    if (/^https?:/.test(src)) img.crossOrigin = 'anonymous'
    img.onload = () => {
      ctx.save()
      drawRoundedRect(ctx, x, y, w, h, r)
      ctx.clip()
      ctx.drawImage(img, x, y, w, h)
      ctx.restore()
      resolve()
    }
    img.onerror = reject
    img.src = src
  })
}

function drawImageCover(ctx, src, x, y, w, h, r) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    if (/^https?:/.test(src)) img.crossOrigin = 'anonymous'
    img.onload = () => {
      const iw = img.width
      const ih = img.height
      const scale = Math.max(w / iw, h / ih)
      const sw = iw * scale
      const sh = ih * scale
      const sx = x + (w - sw) / 2
      const sy = y + (h - sh) / 2
      ctx.save()
      drawRoundedRect(ctx, x, y, w, h, r)
      ctx.clip()
      ctx.drawImage(img, 0, 0, iw, ih, sx, sy, sw, sh)
      ctx.restore()
      resolve()
    }
    img.onerror = reject
    img.src = src
  })
}

// Template gallery event listeners
templateGallery.addEventListener('click', e => {
  const templateCard = e.target.closest('.template-card')
  if (templateCard) {
    const templateName = templateCard.dataset.template
    applyTemplate(templateName)
  }
})

// Initialize with modern template
setAccent(colorInput.value)
imageOverlay.style.background = `rgba(0,0,0,${overlayInput.value})`
cardTitle.style.fontSize = `${titleSize.value}px`
cardTitle.style.color = titleColor.value
cardDate.style.color = detailColor.value
cardLocation.style.color = detailColor.value
cardTag.style.color = detailColor.value
updateFilter()
updateShadow()
updateFont()

// Set initial active template
document.querySelector('[data-template="modern"]').classList.add('active')