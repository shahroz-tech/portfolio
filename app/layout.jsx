import './globals.css'

export const metadata = {
  title: 'Muhammad Shahroz — Full-Stack Engineer',
  description: 'Full-stack engineer specializing in MERN, Laravel & AI integrations. Available for freelance projects.',
  keywords: ['fullstack developer', 'Laravel developer', 'MERN stack', 'freelance developer', 'Muhammad Shahroz'],
  openGraph: {
    title: 'Muhammad Shahroz — Full-Stack Engineer',
    description: 'Building scalable web apps & AI-powered products.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  )
}
