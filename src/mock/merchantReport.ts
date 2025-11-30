// src/mock/merchantReport.ts
export interface ProductMock {
  id: number
  name: string
  categoryName: string
  price: number
  soldQty: number
}

export interface MerchantReportData {
  merchant: {
    id: string
    name: string
    code: string
    address: string
    status: string
  }
  period: {
    start: string
    end: string
  }
  generatedAt: string
  year: number
  products: Array<
    ProductMock & {
      priceFormatted: string
      total: number
      totalFormatted: string
    }
  >
}

/**
 * Fungsi dummy untuk generate report merchant.
 * Nanti cukup ganti fungsi ini dengan fetch API.
 */
export async function getDummyMerchantReport(
  merchantId: string,
): Promise<MerchantReportData> {
  const now = new Date()

  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })

  // Kamu bisa kosongkan array ini untuk test "No Products"
  const productsRaw = [
    {
      id: 1,
      name: 'Espresso',
      categoryName: 'Coffee',
      price: 20000,
      soldQty: 42,
    },
    {
      id: 2,
      name: 'Cappuccino',
      categoryName: 'Coffee',
      price: 28000,
      soldQty: 35,
    },
  ]

  const products = productsRaw.map((p) => ({
    ...p,
    priceFormatted: formatter.format(p.price),
    total: p.price * p.soldQty,
    totalFormatted: formatter.format(p.price * p.soldQty),
  }))

  return {
    merchant: {
      id: merchantId,
      name: 'Coffee Corner Sudirman',
      code: 'CC-SDR',
      address: 'Jl. Sudirman No. 123, Jakarta',
      status: 'active',
    },
    period: {
      start: '2025-11-01',
      end: '2025-11-30',
    },
    generatedAt: now.toISOString().slice(0, 19).replace('T', ' '),
    year: now.getFullYear(),
    products,
  }
}
