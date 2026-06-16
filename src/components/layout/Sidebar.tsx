import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Box,
  Heater,
  Flame,
  Scissors,
  Eye,
  TestTube2,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: '生产概览', icon: LayoutDashboard },
  { path: '/receiving', label: '半成品接收', icon: Package },
  { path: '/mold-preparation', label: '模具准备', icon: Box },
  { path: '/press-vulcanization', label: '平板硫化', icon: Heater },
  { path: '/autoclave-vulcanization', label: '罐式硫化', icon: Flame },
  { path: '/demolding', label: '脱模修边', icon: Scissors },
  { path: '/visual-inspection', label: '外观检验', icon: Eye },
  { path: '/physical-testing', label: '物性抽检', icon: TestTube2 },
  { path: '/energy-stats', label: '能耗统计', icon: Zap },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside
      className={cn(
        'h-screen bg-industrial-dark border-r border-industrial-border flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-56'
      )}
    >
      <div className="flex items-center justify-between px-4 h-14 border-b border-industrial-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-primary flex items-center justify-center">
              <Flame className="w-4 h-4 text-industrial-dark" />
            </div>
            <span className="text-amber-primary font-semibold text-sm tracking-wide">
              硫化车间管理
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-industrial-surface text-status-gray hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                isActive
                  ? 'bg-amber-primary/10 text-amber-primary'
                  : 'text-status-gray hover:text-white hover:bg-industrial-surface'
              )}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-amber-primary')} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>

      <div className="px-4 py-3 border-t border-industrial-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-status-blue/20 flex items-center justify-center">
              <span className="text-xs text-status-blue font-medium">赵</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white truncate">赵刚</p>
              <p className="text-[10px] text-status-gray">车间操作员</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
