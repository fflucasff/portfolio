import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LFF Industries Control Panel',
  robots: { index: false, follow: false, nocache: true },
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-surface-base">{children}</div>
}
