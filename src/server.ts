import express from 'express'
import fs from 'fs'
import path from 'path'
import Handlebars from 'handlebars'
import puppeteer from 'puppeteer'
import { getDummyMerchantReport } from './mock/merchantReport'

const app = express()
const port = process.env.PORT || 4000

// ====== HANDLEBARS HELPERS ======
Handlebars.registerHelper('eq', function (a, b) {
  return a === b
})
Handlebars.registerHelper('inc', function (value) {
  return Number(value) + 1
})

// ====== LOAD TEMPLATE ======
const templatePath = path.join(__dirname, 'templates', 'merchant-report.hbs')
const templateSource = fs.readFileSync(templatePath, 'utf8')
const merchantTemplate = Handlebars.compile(templateSource)

// ====== HTML PREVIEW ======
app.get('/owner/report/merchant/:id/preview', async (req, res) => {
  try {
    const merchantId = req.params.id
    const data = await getDummyMerchantReport(merchantId)
    const html = merchantTemplate(data)

    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(html)
  } catch (err) {
    console.error(err)
    res.status(500).send('Failed to render preview')
  }
})

// ====== PDF EXPORT ======
app.get('/api/report/merchant/:id/pdf', async (req, res) => {
  const merchantId = req.params.id

  try {
    const data = await getDummyMerchantReport(merchantId)
    const html = merchantTemplate(data)

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    })

    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: 'networkidle0' })

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '15mm',
        bottom: '20mm',
        left: '15mm',
      },
    })

    await browser.close()

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `inline; filename="merchant-${merchantId}.pdf"`,
    )
    res.send(pdfBuffer)
  } catch (err) {
    console.error(err)
    res.status(500).send('Failed to generate PDF')
  }
})

app.listen(port, () => {
  console.log(`Report service listening on http://localhost:${port}`)
})
