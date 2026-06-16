import { Bell, Search, Clock } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/': '生产概览',
  '/receiving': '半成品接收',
  '/mold-preparation': '模具准备',
  '/press-vulcanization': '平板硫化',
  '/autoclave-vulcanization': '罐式硫化',
  '/demolding': '脱模修边',
  '/visual-inspection': '外观检验',
  '/physical-testing': '物性抽检',
  '/energy-stats': '能耗统计',
}

export default function TopBar() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || '硫化车间管理系统'
  const now = new Date()
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  return (
    <header className="h-14 bg-industrial-dark border-b border-industrial-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-white font-medium text-base">{title}</h1>
        <div className="flex items-center gap-1.5 text-status-gray text-xs">
          <Clock className="w-3.5 h-3.5" />
          <span className="font-mono">{timeStr}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-status-gray" />
          <input
            type="text"
            placeholder="搜索批次号、模具号..."
            className="bg-industrial-surface border border-industrial-border rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder:text-status-gray focus:outline-none focus:border-amber-primary/50 w-56 transition-colors"
          />
        </div>
        <button className="relative p-2 rounded-lg hover:bg-industrial-surface text-status-gray hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-red rounded-full" />
        </button>
      </div>
    </header>
  )
}
