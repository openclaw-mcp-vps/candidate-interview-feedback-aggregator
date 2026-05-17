import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HireSignal — Aggregate Interview Feedback & Predict Hire Success',
  description: 'Collect structured feedback from multiple interviewers and use historical data to predict candidate success probability.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b893f2d6-f372-48a5-9e05-cd3e734596aa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
