import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Wand2,
  GitCompare,
  Library,
  Scale,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  User,
  Settings,
  CreditCard,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/generator', icon: Wand2, label: 'Generator' },
  { to: '/compare', icon: GitCompare, label: 'Compare' },
  { to: '/clauses', icon: Library, label: 'Clause Library' },
  { to: '/pricing', icon: CreditCard, label: 'Pricing' },
]

const bottomNavItems = [
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onMobileToggle: () => void
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileToggle }: SidebarProps) {
  const { profile, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const sidebarContent = (
    <aside
      className={cn(
        'flex flex-col h-full bg-[#162440] border-r border-[#1E3A5F] transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={cn('flex items-center gap-3 p-4 border-b border-[#1E3A5F] h-16', collapsed && 'justify-center')}>
        <div className="flex-shrink-0 h-8 w-8 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
          <Scale className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <span className="text-base font-bold text-[#F1F5F9]">LegalAI</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/20'
                  : 'text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9]',
                collapsed && 'justify-center px-2'
              )
            }
            onClick={() => onMobileToggle && onMobileToggle()}
          >
            <Icon className="h-4.5 w-4.5 flex-shrink-0" style={{ width: 18, height: 18 }} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}

        {/* Divider */}
        <div className="my-2 border-t border-[#1E3A5F]" />

        {bottomNavItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/20'
                  : 'text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9]',
                collapsed && 'justify-center px-2'
              )
            }
            onClick={() => onMobileToggle && onMobileToggle()}
          >
            <Icon style={{ width: 18, height: 18 }} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className={cn('p-3 border-t border-[#1E3A5F]', collapsed && 'flex flex-col items-center')}>
        {!collapsed ? (
          <div
            className="flex items-center gap-3 px-2 py-2 rounded-[8px] hover:bg-[#1E3A5F] transition-colors cursor-pointer"
            onClick={() => navigate('/profile')}
          >
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarFallback className="text-xs">
                {getInitials(profile?.fullName ?? 'U')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#F1F5F9] truncate">{profile?.fullName ?? 'User'}</p>
              <p className="text-xs text-[#94A3B8] truncate">{profile?.firmName ?? 'Firm'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-[#94A3B8] hover:text-[#EF4444] transition-colors flex-shrink-0"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="p-2 text-[#94A3B8] hover:text-[#EF4444] transition-colors rounded-[8px] hover:bg-[#1E3A5F]"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}

        {/* Collapse toggle */}
        <button
          onClick={onToggle}
          className={cn(
            'mt-2 w-full flex items-center justify-center py-1.5 rounded-[8px] text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors text-xs gap-1',
          )}
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <><ChevronLeft className="h-3.5 w-3.5" /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex h-full">{sidebarContent}</div>

      {/* Mobile hamburger button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#162440] border border-[#1E3A5F] rounded-[8px] text-[#F1F5F9]"
        onClick={onMobileToggle}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={onMobileToggle} />
      )}

      {/* Mobile sidebar drawer */}
      <div
        className={cn(
          'md:hidden fixed top-0 left-0 z-50 h-full transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <aside className="flex flex-col h-full w-60 bg-[#162440] border-r border-[#1E3A5F]">
          <div className="flex items-center gap-3 p-4 border-b border-[#1E3A5F] h-16">
            <div className="h-8 w-8 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
              <Scale className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold text-[#F1F5F9]">LegalAI</span>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onMobileToggle}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/20'
                      : 'text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9]'
                  )
                }
              >
                <Icon style={{ width: 18, height: 18 }} className="flex-shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="p-3 border-t border-[#1E3A5F]">
            <div className="flex items-center gap-3 px-2 py-2 rounded-[8px]">
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback className="text-xs">
                  {getInitials(profile?.fullName ?? 'U')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#F1F5F9] truncate">{profile?.fullName}</p>
                <p className="text-xs text-[#94A3B8] truncate">{profile?.firmName}</p>
              </div>
              <button onClick={handleLogout} className="text-[#94A3B8] hover:text-[#EF4444]">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

export function useSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  return {
    collapsed,
    mobileOpen,
    onToggle: () => setCollapsed((c) => !c),
    onMobileToggle: () => setMobileOpen((o) => !o),
  }
}
