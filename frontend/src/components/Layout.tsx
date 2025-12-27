import { ReactNode } from 'react'
import { Sidebar } from './Sidebar'

interface LayoutProps {
  children: ReactNode
  activePath: string
  onNavigate: (path: string) => void
}

export function Layout({ children, activePath, onNavigate }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-dark-bg">
      <Sidebar activePath={activePath} onNavigate={onNavigate} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
