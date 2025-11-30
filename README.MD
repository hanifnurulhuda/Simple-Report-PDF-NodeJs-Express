
# REPORT-SERVICE

PDF Reporting Engine for the **PointOfSales System**

This service generates **HTML previews** and **PDF exports** for various modules such as Merchant, Product, Staff, Category, Transaction, and aggregated reports.
The engine uses:

* **Node.js + Express** as the HTTP service
* **Handlebars** as the template engine
* **Puppeteer (Chromium)** as the PDF renderer (A4, print-optimized)
* **Modular mock data** for local development
* **Dynamic `.hbs` templates** for easy website-like design

Data can be replaced with real API responses from Laravel or Go without changing core logic.

---

## 1. Key Features

### PDF Generation (A4)

Powered by Puppeteer Chromium, producing professional PDFs with:

* Full printBackground support
* Consistent margins
* Automatic page breaks
* Multi-page long tables
* Full CSS rendering

### HTML Preview

Dedicated preview routes allow designers or QA to view the report in HTML before exporting it as PDF.

### Handlebars Templating

* Templates behave like regular HTML
* Supports helpers such as `eq` and `inc`
* Easy to add new templates:

  * `merchant-report.hbs`
  * `product-report.hbs`
  * `staff-report.hbs`
  * and other custom reports

### Separated Mock Data

All mock data used for local development is stored in:

```
src/mock/
```

### Production-Ready

* No-sandbox flags for secure server environments
* Headless Chromium
* Express routing
* Fully Docker-compatible

---

## 2. Folder Structure

```
REPORT-SERVICE/
  package.json
  tsconfig.json
  src/
    server.ts
    templates/
      merchant-report.hbs
    mock/
      merchantReport.ts
```

---

## 3. Installation

Install dependencies:

```
npm install
```

Start development mode:

```
npm run dev
```

Build TypeScript:

```
npm run build
```

Run the compiled build:

```
npm start
```

---

## 4. Endpoints

### HTML Preview

```
GET /owner/report/merchant/:id/preview
```

Example:

```
http://localhost:4000/owner/report/merchant/1/preview
```

### PDF Export

```
GET /api/report/merchant/:id/pdf
```

Example:

```
http://localhost:4000/api/report/merchant/1/pdf
```

The PDF is streamed inline (`Content-Disposition: inline`).

---

## 5. Adding a New Report

1. Create a new template:

```
src/templates/staff-report.hbs
```

2. Add corresponding mock data:

```
src/mock/staffReport.ts
```

3. Add preview and PDF routes:

```ts
app.get('/owner/report/staff/:id/preview', ...)
app.get('/api/report/staff/:id/pdf', ...)
```

4. Compile the template with Handlebars and generate PDF using Puppeteer.

---

## 6. Using Real API Data

Replace mock fetch logic:

```ts
async function getMerchantReport(id: string) {
  const res = await fetch(`${process.env.API_URL}/owner/report/merchant/${id}`)
  return await res.json()
}
```

Then use:

```ts
const data = await getMerchantReport(merchantId)
```

No template changes required.

---

## 7. Development Tips

### Use HTML Preview for Styling

Preview routes allow instant iteration without regenerating PDFs.

### Template Styling

You can use:

* Inline CSS
* System fonts
* Print-specific CSS
* Page-break rules for large tables

### Page Break Control

Example CSS:

```css
page-break-inside: avoid;
page-break-after: auto;
```

---

## 8. Dependencies

* express
* puppeteer
* handlebars
* typescript
* nodemon (dev)

---

## 9. Basic Template Example

```hbs
<div class="section-title">Merchant Info</div>
{{merchant.name}} - {{merchant.code}}
```

Helper example:

```hbs
{{#if (eq merchant.status "active")}}
  Active
{{else}}
  Inactive
{{/if}}
```

---