import {
  Waves,
  Sparkles,
  Mic2,
  Users,
  Sliders,
  FileText,
  LayoutGrid,
  Plus,
  Music
} from 'lucide-react'

interface NavItem {
  icon: React.ReactNode
  label: string
  path: string
  badge?: string
}

interface SidebarProps {
  activePath: string
  onNavigate: (path: string) => void
}

const mainNavItems: NavItem[] = [
  { icon: <Waves className="w-5 h-5" />, label: 'Track Separation', path: '/separation' },
  { icon: <Sparkles className="w-5 h-5" />, label: 'AI Studio', path: '/ai-studio', badge: 'Beta' },
  { icon: <Mic2 className="w-5 h-5" />, label: 'Voice Studio', path: '/voice-studio' },
  { icon: <Users className="w-5 h-5" />, label: 'Jam Sessions', path: '/jam-sessions' },
  { icon: <Sliders className="w-5 h-5" />, label: 'Mastering', path: '/mastering' },
  { icon: <FileText className="w-5 h-5" />, label: 'Lyric Writer', path: '/lyrics' },
  { icon: <LayoutGrid className="w-5 h-5" />, label: 'Plugins', path: '/plugins' },
]

export function Sidebar({ activePath, onNavigate }: SidebarProps) {
  return (
    <aside className="w-56 bg-dark-sidebar h-screen flex flex-col border-r border-subtle">
      {/* Logo */}
      <div className="p-4 flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <Music className="w-5 h-5 text-black" />
        </div>
        <span className="text-xl font-semibold">PlayAI</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-2 py-4">
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.path}>
              <button
                onClick={() => onNavigate(item.path)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                  transition-colors duration-150
                  ${activePath === item.path
                    ? 'bg-dark-hover text-white'
                    : 'text-white/70 hover:bg-dark-hover hover:text-white'
                  }
                `}
              >
                {item.icon}
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-xs bg-dark-hover rounded text-white/60">
                    {item.badge}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Setlists Section */}
        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
            Setlists
          </h3>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-accent hover:bg-dark-hover transition-colors">
            <Plus className="w-5 h-5" />
            <span>New setlist</span>
          </button>
        </div>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-subtle">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-dark-elevated rounded-full flex items-center justify-center">
            <span className="text-sm text-white/70">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">user@playai.com</p>
            <p className="text-xs text-accent">Free</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
