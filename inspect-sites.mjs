import fs from 'fs'
import puppeteer from 'puppeteer-core'

const OUT = 'C:/Users/ren0/Desktop/dexio/src/assets/projects'
fs.mkdirSync(OUT, { recursive: true })

const sites = [
  { key: 'ozbecross', url: 'https://ozbecross-uz.vercel.app/' },
  { key: 'nexus-education', url: 'https://education-dashboard-nine.vercel.app/' },
  { key: 'zuno-toys', url: 'https://zuno-toysuz.vercel.app/' },
  { key: 'laberry', url: 'https://www.laberry.uz/' },
  { key: 'chocoberry', url: 'https://www.chocoberry-n1.uz/' },
  { key: 'fiano-flowers', url: 'https://sofia-flowers-uz.vercel.app/' },
  { key: 'london-wear', url: 'https://london-wear.vercel.app/' },
]

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--ignore-certificate-errors'],
})

for (const site of sites) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
  const result = { key: site.key, url: site.url, ok: false }
  try {
    const response = await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    result.status = response?.status()
    await new Promise((r) => setTimeout(r, 3500))
    result.info = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? '',
      h1: [...document.querySelectorAll('h1')].map((el) => el.textContent.trim()).slice(0, 3),
      headings: [...document.querySelectorAll('h2, h3')].map((el) => el.textContent.trim()).filter(Boolean).slice(0, 18),
      nav: [...document.querySelectorAll('nav a, header a')].map((el) => el.textContent.trim()).filter(Boolean).slice(0, 16),
      body: document.body.innerText.replace(/\s+/g, ' ').slice(0, 900),
      images: [...document.querySelectorAll('img')].slice(0, 6).map((img) => ({ alt: img.alt, src: img.currentSrc.slice(0, 90) })),
      buttons: [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean).slice(0, 12),
    }))
    await page.screenshot({ path: `${OUT}/${site.key}.jpg`, type: 'jpeg', quality: 82 })
    result.ok = true
  } catch (error) {
    result.error = error.message
  }
  console.log(JSON.stringify(result, null, 2))
  await page.close()
}

await browser.close()
