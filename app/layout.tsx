import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'سیستم آموزش بالینی هوشمند',
  description: 'پلتفرم تمرین شرح‌حالگیری و تشخیص با هوش مصنوعی',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
