import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar, useSidebar } from './Sidebar'
import { Topbar } from './Topbar'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/generator': 'AI Contract Generator',
  '/compare': 'Contract Comparison',
  '/clauses': 'Clause Library',
  '/pricing': 'Pricing',
}

export function AppShell() {
  const { collapsed, mobileOpen, onToggle, onMobileToggle } = useSidebar()
  const location = useLocation()

  const isEditorPage = location.pathname.startsWith('/editor')
  const title = isEditorPage
    ? 'Contract Editor'
    : pageTitles[location.pathname] ?? 'LegalAI'

  return (
    <div className="flex h-screen bg-[#0D1B2E] overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        onToggle={onToggle}
        mobileOpen={mobileOpen}
        onMobileToggle={onMobileToggle}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar title={title} />
        <main className="flex-1 overflow-auto bg-[#0D1B2E]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
