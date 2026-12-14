import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import { ArrowLeft, Download, Grid, Printer, QrCode } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'

function normalizeBaseUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '')
  if (!trimmed) return typeof window !== 'undefined' ? window.location.origin : 'https://example.com'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function QrPage() {
  const defaultOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://sweetcrumbs.vercel.app'
  const [siteUrl, setSiteUrl] = useState(defaultOrigin)
  const [activeTab, setActiveTab] = useState('a5') // 'a5' | 'tables'
  const [mainQrDataUrl, setMainQrDataUrl] = useState('')
  const [tableQrs, setTableQrs] = useState([])
  const [generatedForUrl, setGeneratedForUrl] = useState('')

  const cleanUrl = useMemo(() => normalizeBaseUrl(siteUrl), [siteUrl])
  const tableCount = SHOP_CONFIG.tableCount || 20
  const isGeneratingTables = generatedForUrl !== cleanUrl

  // Generate main QR code whenever URL changes
  useEffect(() => {
    let cancelled = false
    QRCode.toDataURL(cleanUrl, {
      width: 560,
      margin: 2,
      color: {
        dark: '#2A1810',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((dataUrl) => {
        if (!cancelled) setMainQrDataUrl(dataUrl)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [cleanUrl])

  // Generate Table 1..N QR codes
  useEffect(() => {
    let cancelled = false

    const numbers = Array.from({ length: tableCount }, (_, i) => i + 1)
    Promise.all(
      numbers.map(async (num) => {
        const targetUrl = `${cleanUrl}/?table=${num}`
        const dataUrl = await QRCode.toDataURL(targetUrl, {
          width: 300,
          margin: 1,
          color: {
            dark: '#2A1810',
            light: '#FFFFFF',
          },
          errorCorrectionLevel: 'M',
        })
        return { table: num, url: targetUrl, dataUrl }
      }),
    )
      .then((results) => {
        if (!cancelled) {
          setTableQrs(results)
          setGeneratedForUrl(cleanUrl)
        }
      })
      .catch(() => {
        if (!cancelled) setGeneratedForUrl(cleanUrl)
      })

    return () => {
      cancelled = true
    }
  }, [cleanUrl, tableCount])

  const handleDownloadPng = async () => {
    if (!mainQrDataUrl) return
    // Render a crisp branded PNG card on an offscreen canvas
    const canvas = document.createElement('canvas')
    canvas.width = 900
    canvas.height = 1180
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Background
    ctx.fillStyle = SHOP_CONFIG.colors.cream || '#FFFBF5'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Border frame
    ctx.strokeStyle = SHOP_CONFIG.colors.primary
    ctx.lineWidth = 14
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64)

    // Shop name
    ctx.fillStyle = SHOP_CONFIG.colors.primary
    ctx.font = 'bold 48px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText(SHOP_CONFIG.name, canvas.width / 2, 130)

    // Subtitle
    ctx.fillStyle = '#57534E'
    ctx.font = '600 28px sans-serif'
    ctx.fillText('Scan to view our menu', canvas.width / 2, 185)

    // QR white box + image
    const qrImg = new Image()
    qrImg.onload = () => {
      const qrSize = 560
      const qrX = (canvas.width - qrSize) / 2
      const qrY = 250

      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48)
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)

      // Footer info
      ctx.fillStyle = '#2A1810'
      ctx.font = 'bold 28px sans-serif'
      ctx.fillText(`WhatsApp Orders: +${SHOP_CONFIG.whatsapp}`, canvas.width / 2, 920)

      ctx.fillStyle = '#78716C'
      ctx.font = '22px sans-serif'
      ctx.fillText(cleanUrl, canvas.width / 2, 975)

      const link = document.createElement('a')
      link.download = `${SHOP_CONFIG.shortName.toLowerCase().replace(/\s+/g, '-')}-menu-qr.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    qrImg.src = mainQrDataUrl
  }

  const handlePrint = (mode) => {
    setActiveTab(mode)
    setTimeout(() => {
      window.print()
    }, 80)
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Controls & Navigation (Hidden when printing) */}
      <div className="print:hidden space-y-6 mb-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Menu</span>
          </Link>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[var(--brand-ink)]">
            QR Code &amp; Print Kit
          </h1>
          <p className="mt-1 text-sm sm:text-base text-stone-600">
            Generate printable A5 table tents and per-table QR stickers (Table 1–{tableCount}) for{' '}
            {SHOP_CONFIG.name}.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-amber-900/10 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-7">
              <label
                htmlFor="qr-site-url"
                className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
              >
                Deployed Site URL
              </label>
              <input
                id="qr-site-url"
                type="url"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="https://your-bakery-menu.vercel.app"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>

            <div className="md:col-span-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={!mainQrDataUrl}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm hover:bg-[var(--brand-primaryDark)] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PNG</span>
              </button>

              <button
                type="button"
                onClick={() => handlePrint(activeTab)}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-white border border-amber-900/20 text-[var(--brand-ink)] font-semibold text-sm hover:bg-amber-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>Print {activeTab === 'a5' ? 'A5 Card' : 'Table Sheet'}</span>
              </button>
            </div>
          </div>

          {/* Layout Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-amber-900/10">
            <button
              type="button"
              onClick={() => setActiveTab('a5')}
              className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                activeTab === 'a5'
                  ? 'bg-[var(--brand-surface)] text-[var(--brand-primary)] ring-1 ring-[var(--brand-primary)]'
                  : 'text-stone-600 hover:bg-amber-50'
              }`}
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>A5 Table Card</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tables')}
              className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                activeTab === 'tables'
                  ? 'bg-[var(--brand-surface)] text-[var(--brand-primary)] ring-1 ring-[var(--brand-primary)]'
                  : 'text-stone-600 hover:bg-amber-50'
              }`}
            >
              <Grid className="w-4 h-4" aria-hidden="true" />
              <span>Tables 1–{tableCount} Sheet (?table=N)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── A5 Printable Table Card ─────────────────────────────────────────── */}
      <section
        aria-label="Printable A5 table card"
        className={`${activeTab === 'a5' ? 'block' : 'hidden'} print-a5-wrapper`}
      >
        <div className="max-w-[520px] mx-auto bg-white rounded-3xl border-[6px] border-[var(--brand-primary)] p-7 sm:p-10 text-center shadow-lg print:shadow-none print:rounded-none print:mx-auto print:w-[148mm] print:min-h-[200mm] print:flex print:flex-col print:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {SHOP_CONFIG.badgeText}
            </p>
            <h2 className="mt-2 font-serif font-bold text-3xl sm:text-4xl text-[var(--brand-primary)]">
              {SHOP_CONFIG.name}
            </h2>
            <p className="mt-2 text-base sm:text-lg font-semibold text-stone-700">
              Scan to view our menu
            </p>
          </div>

          <div className="my-7 flex justify-center">
            <div className="p-4 rounded-2xl bg-[var(--brand-cream)] border border-amber-900/15 inline-block">
              {mainQrDataUrl ? (
                <img
                  src={mainQrDataUrl}
                  alt={`QR code linking to ${cleanUrl}`}
                  className="w-56 h-56 sm:w-64 sm:h-64"
                />
              ) : (
                <div className="w-56 h-56 flex items-center justify-center text-sm text-stone-500">
                  Generating QR...
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2 border-t border-amber-900/15 pt-5">
            <p className="text-sm font-bold text-[var(--brand-ink)]">
              Order via WhatsApp: +{SHOP_CONFIG.whatsapp}
            </p>
            <p className="text-xs text-stone-600">{SHOP_CONFIG.address}</p>
            <p className="text-[11px] text-stone-500 break-all">{cleanUrl}</p>
          </div>
        </div>
      </section>

      {/* ── Tables 1..20 Printable Sheet ────────────────────────────────────── */}
      <section
        aria-label={`Printable QR codes for tables 1 to ${tableCount}`}
        className={`${activeTab === 'tables' ? 'block' : 'hidden'}`}
      >
        <div className="print:hidden mb-4 flex items-center justify-between">
          <p className="text-sm text-stone-600">
            Each code opens <code className="px-1.5 py-0.5 rounded bg-amber-100 text-xs">{cleanUrl}/?table=N</code>{' '}
            and auto-fills Dine-in table number in the cart.
          </p>
        </div>

        {isGeneratingTables && tableQrs.length === 0 ? (
          <div className="py-12 text-center text-stone-500">Generating {tableCount} QR codes...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 print:grid-cols-4 print:gap-3">
            {tableQrs.map((entry) => (
              <div
                key={entry.table}
                className="bg-white rounded-2xl border-2 border-[var(--brand-primary)]/80 p-3.5 text-center shadow-sm break-inside-avoid print:shadow-none print:rounded-xl"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-accent)] truncate">
                  {SHOP_CONFIG.shortName}
                </p>
                <p className="font-serif font-bold text-lg text-[var(--brand-primary)]">
                  Table {entry.table}
                </p>
                <div className="my-2 flex justify-center">
                  <img
                    src={entry.dataUrl}
                    alt={`QR code for Table ${entry.table}`}
                    className="w-32 h-32 print:w-28 print:h-28"
                  />
                </div>
                <p className="text-[10px] font-semibold text-stone-700">
                  Scan to order from table
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
