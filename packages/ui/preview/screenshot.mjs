// Screenshots the preview (vite dev server must be running on :5199): node screenshot.mjs
import { createRequire } from 'node:module'
const { chromium } = createRequire('D:/Projects/Shaya/landing-wp/package.json')('playwright-core')
const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' })
for (const mode of ['light', 'dark']) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 900 } })
  await pg.goto('http://localhost:5199/?mode=' + mode)
  await pg.waitForTimeout(800)
  await pg.screenshot({ path: `../qa/preview-${mode}.png`, fullPage: true })
  await pg.close()
}
await b.close()
