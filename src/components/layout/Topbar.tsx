import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, ChevronDown, User, Settings, LogOut } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useAuth } from '@/hooks/useAuth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'

interface TopbarProps {
  title: string
}

export function Topbar({ title }: TopbarProps) {
  const { profile, logout } = useAuth()
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const [hasNotifications] = useState(true)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-[#1E3A5F] bg-[#0D1B2E] flex-shrink-0">
      {/* Title */}
      <div className="md:block hidden">
        <h1 className="text-lg font-semibold text-[#F1F5F9]">{title}</h1>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Search */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search contracts..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-9 w-56 rounded-[8px] border border-[#1E3A5F] bg-[#162440] pl-9 pr-3 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative h-9 w-9 rounded-[8px] border border-[#1E3A5F] flex items-center justify-center text-[#94A3B8] hover:bg-[#162440] hover:text-[#F1F5F9] transition-colors">
          <Bell className="h-4 w-4" />
          {hasNotifications && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#2563EB]" />
          )}
        </button>

        {/* User menu */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex items-center gap-2 h-9 px-2 rounded-[8px] border border-[#1E3A5F] hover:bg-[#162440] transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-[10px]">
                  {getInitials(profile?.fullName ?? 'U')}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-[#F1F5F9] hidden sm:block max-w-28 truncate">
                {profile?.fullName ?? 'User'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              className="z-50 min-w-48 rounded-[8px] border border-[#1E3A5F] bg-[#162440] p-1 shadow-xl mt-1"
              sideOffset={4}
            >
              <div className="px-3 py-2 border-b border-[#1E3A5F] mb-1">
                <p className="text-sm font-medium text-[#F1F5F9]">{profile?.fullName}</p>
                <p className="text-xs text-[#94A3B8] truncate">{profile?.email}</p>
              </div>

              <DropdownMenu.Item
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#94A3B8] rounded-[6px] cursor-pointer hover:bg-[#1E3A5F] hover:text-[#F1F5F9] focus:outline-none transition-colors"
              >
                <User className="h-4 w-4" />
                Profile
              </DropdownMenu.Item>
              <DropdownMenu.Item
                onClick={() => navigate('/settings')}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#94A3B8] rounded-[6px] cursor-pointer hover:bg-[#1E3A5F] hover:text-[#F1F5F9] focus:outline-none transition-colors"
              >
                <Settings className="h-4 w-4" />
                Settings
              </DropdownMenu.Item>

              <DropdownMenu.Separator className="my-1 h-px bg-[#1E3A5F]" />

              <DropdownMenu.Item
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#EF4444] rounded-[6px] cursor-pointer hover:bg-[#EF4444]/10 focus:outline-none transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  )
}
