import type { Mold } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'
import { Thermometer, Clock, Wrench, Play, CircleDot } from 'lucide-react'

const statusConfig: Record<Mold['status'], { label: string; color: string; glow: string }> = {
  idle: { label: '闲置中', color: 'text-status-gray', glow: 'shadow-status-gray/40' },
  preheating: { label: '预热中', color: 'text-status-blue', glow: 'shadow-status-blue/40' },
  in_use: { label: '使用中', color: 'text-status-green', glow: 'shadow-status-green/40' },
  maintenance: { label: '维护中', color: 'text-status-red', glow: 'shadow-status-red/40' },
}

const statItems: { status: Mold['status']; label: string; icon: typeof Thermometer }[] = [
  { status: 'idle', label: '闲置中', icon: CircleDot },
  { status: 'preheating', label: '预热中', icon: Thermometer },
  { status: 'in_use', label: '使用中', icon: Play },
  { status: 'maintenance', label: '维护中', icon: Wrench },
]

function usageColor(ratio: number) {
  if (ratio > 0.95) return 'bg-status-red'
  if (ratio > 0.8) return 'bg-status-orange'
  return 'bg-amber-primary'
}

function TempGauge({ current, target }: { current: number; target: number }) {
  const pct = Math.min((current / target) * 100, 100)
  const r = 40
  const circ = 2 * Math.PI * r
  const offset = circ - (circ * pct) / 100

  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#2D3748" strokeWidth="6" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke="#3B82F6" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono text-lg text-white">{current}°C</span>
        <span className="text-[10px] text-status-gray">目标 {target}°C</span>
      </div>
    </div>
  )
}

export default function MoldPreparation() {
  const { molds, updateMoldStatus } = useAppStore()

  const countBy = (s: Mold['status']) => molds.filter((m) => m.status === s).length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {statItems.map((item) => {
          const Icon = item.icon
          const cfg = statusConfig[item.status]
          return (
            <div key={item.status} className="bg-industrial-card rounded-xl p-4 border border-industrial-border flex items-center gap-3">
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center bg-industrial-surface', cfg.color)}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-status-gray text-xs">{item.label}</p>
                <p className={cn('text-2xl font-semibold', cfg.color)}>{countBy(item.status)}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {molds.map((mold) => {
          const cfg = statusConfig[mold.status]
          const ratio = mold.usageCount / mold.maxUsage
          return (
            <div key={mold.id} className="bg-industrial-card rounded-xl p-4 border border-industrial-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn('w-2 h-2 rounded-full shadow-sm', cfg.glow, {
                    'bg-status-gray': mold.status === 'idle',
                    'bg-status-blue': mold.status === 'preheating',
                    'bg-status-green': mold.status === 'in_use',
                    'bg-status-red': mold.status === 'maintenance',
                  })} />
                  <span className="font-mono text-white font-medium">{mold.moldNo}</span>
                </div>
                <span className={cn('text-xs px-2 py-0.5 rounded-full bg-industrial-surface', cfg.color)}>
                  {cfg.label}
                </span>
              </div>
              <p className="text-status-gray text-xs">{mold.specification}</p>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-status-gray">使用进度</span>
                  <span className="text-white font-mono">{mold.usageCount}/{mold.maxUsage}</span>
                </div>
                <div className="h-1.5 bg-industrial-surface rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all', usageColor(ratio))} style={{ width: `${Math.min(ratio * 100, 100)}%` }} />
                </div>
              </div>
              {(mold.status === 'preheating' || mold.status === 'in_use') && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Thermometer className="w-3.5 h-3.5 text-status-blue" />
                  <span className="font-mono text-white">{mold.currentTemp}°C</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-[11px] text-status-gray">
                <span>预热 {mold.preheatTemp}°C</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{mold.preheatDuration}min</span>
              </div>
              {mold.status === 'preheating' && (
                <TempGauge current={mold.currentTemp} target={mold.preheatTemp} />
              )}
              {mold.status === 'idle' && (
                <button
                  onClick={() => updateMoldStatus(mold.id, 'preheating')}
                  className="w-full py-2 rounded-lg bg-status-blue/15 text-status-blue text-xs font-medium hover:bg-status-blue/25 transition-colors"
                >
                  开始预热
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="bg-industrial-card rounded-xl border border-industrial-border overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-industrial-border text-status-gray">
              <th className="text-left py-3 px-4 font-medium">模具编号</th>
              <th className="text-left py-3 px-4 font-medium">规格</th>
              <th className="text-left py-3 px-4 font-medium">状态</th>
              <th className="text-left py-3 px-4 font-medium">使用次数</th>
              <th className="text-left py-3 px-4 font-medium">当前温度</th>
              <th className="text-left py-3 px-4 font-medium">预热温度</th>
              <th className="text-left py-3 px-4 font-medium">预热时长</th>
              <th className="text-left py-3 px-4 font-medium">上次使用</th>
            </tr>
          </thead>
          <tbody>
            {molds.map((m) => {
              const c = statusConfig[m.status]
              return (
                <tr key={m.id} className="border-b border-industrial-border/50 hover:bg-industrial-surface/50 transition-colors">
                  <td className="py-2.5 px-4 font-mono text-white">{m.moldNo}</td>
                  <td className="py-2.5 px-4 text-status-gray">{m.specification}</td>
                  <td className="py-2.5 px-4"><span className={c.color}>{c.label}</span></td>
                  <td className="py-2.5 px-4 font-mono text-white">{m.usageCount}/{m.maxUsage}</td>
                  <td className="py-2.5 px-4 font-mono text-white">{m.currentTemp}°C</td>
                  <td className="py-2.5 px-4 font-mono text-status-gray">{m.preheatTemp}°C</td>
                  <td className="py-2.5 px-4 text-status-gray">{m.preheatDuration}min</td>
                  <td className="py-2.5 px-4 text-status-gray">{m.lastUsed}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
