import { Flame, Thermometer, Clock, Gauge, AlertTriangle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts'
import type { AutoclaveVulcanization } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'

const steamData = [
  { time: '08:00', pressure: 0.52 }, { time: '08:30', pressure: 0.55 },
  { time: '09:00', pressure: 0.58 }, { time: '09:30', pressure: 0.61 },
  { time: '10:00', pressure: 0.57 }, { time: '10:30', pressure: 0.63 },
  { time: '11:00', pressure: 0.66 }, { time: '11:30', pressure: 0.64 },
  { time: '12:00', pressure: 0.59 }, { time: '12:30', pressure: 0.62 },
  { time: '13:00', pressure: 0.68 }, { time: '13:30', pressure: 0.65 },
]

const statusMap: Record<AutoclaveVulcanization['status'], { label: string; color: string }> = {
  running: { label: '运行中', color: 'bg-status-green' },
  completed: { label: '已完成', color: 'bg-status-gray' },
  waiting: { label: '等待中', color: 'bg-status-blue' },
  alarm: { label: '报警', color: 'bg-status-red' },
}

function pressureColor(v: number) {
  if (v < 0.7) return 'text-status-green'
  if (v <= 0.8) return 'text-amber-primary'
  return 'text-status-red'
}

function pressureDot(v: number) {
  if (v < 0.7) return 'bg-status-green'
  if (v <= 0.8) return 'bg-amber-primary'
  return 'bg-status-red'
}

function remaining(item: AutoclaveVulcanization) {
  if (item.status !== 'running') return null
  const start = new Date(item.startTime).getTime()
  const end = start + item.duration * 60 * 1000
  const left = Math.max(0, Math.round((end - Date.now()) / 60000))
  const h = Math.floor(left / 60)
  const m = left % 60
  return h > 0 ? `${h}h ${m}min` : `${m}min`
}

export default function AutoclaveVulcanization() {
  const { autoclaveVulcanizations } = useAppStore()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {autoclaveVulcanizations.map((item, i) => (
          <div key={item.id} className="bg-industrial-card border border-industrial-border rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-primary" />
                <span className="text-sm font-medium text-white">{i + 1}# 硫化罐</span>
              </div>
              <span className={cn('text-[10px] px-2 py-0.5 rounded-full text-white', statusMap[item.status].color)}>
                {statusMap[item.status].label}
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className={cn('text-3xl font-mono font-bold', pressureColor(item.steamPressure))}>
                {item.steamPressure.toFixed(2)}
              </span>
              <span className="text-status-gray text-sm mb-1">MPa</span>
              <span className={cn('w-2 h-2 rounded-full ml-1 mb-2', pressureDot(item.steamPressure))} />
            </div>
            <div className="flex items-center gap-4 text-xs text-status-gray">
              <span className="flex items-center gap-1"><Thermometer className="w-3.5 h-3.5" />{item.temperature}°C</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{item.duration}min</span>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-status-gray flex items-center gap-1"><Gauge className="w-3.5 h-3.5" />装载 {item.loadCount}/{item.maxLoad}</span>
                <span className="text-white">{Math.round(item.loadCount / item.maxLoad * 100)}%</span>
              </div>
              <div className="h-1.5 bg-industrial-surface rounded-full overflow-hidden">
                <div className="h-full bg-amber-primary rounded-full" style={{ width: `${(item.loadCount / item.maxLoad) * 100}%` }} />
              </div>
            </div>
            {item.status === 'running' && (
              <div className="flex items-center gap-1.5 text-xs text-status-green bg-status-green/10 rounded-lg px-3 py-2">
                <Clock className="w-3.5 h-3.5" />
                <span>剩余 {remaining(item) ?? '--'}</span>
              </div>
            )}
            {item.steamPressure > 0.8 && (
              <div className="flex items-center gap-1.5 text-xs text-status-red bg-status-red/10 rounded-lg px-3 py-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>蒸汽压力超限</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-xl p-5">
        <h3 className="text-sm font-medium text-white mb-4">蒸汽压力趋势</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={steamData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
            <XAxis dataKey="time" tick={{ fill: '#6B7280', fontSize: 11 }} />
            <YAxis domain={[0.3, 0.9]} tick={{ fill: '#6B7280', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 8, fontSize: 12 }} labelStyle={{ color: '#6B7280' }} />
            <ReferenceLine y={0.8} stroke="#EF4444" strokeDasharray="6 3" label={{ value: '安全阈值 0.8', fill: '#EF4444', fontSize: 11 }} />
            <Line type="monotone" dataKey="pressure" stroke="#F59E0B" strokeWidth={2} dot={{ fill: '#F59E0B', r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-xl p-5">
        <h3 className="text-sm font-medium text-white mb-4">批次操作记录</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-industrial-border text-status-gray">
                <th className="text-left py-2.5 px-3">批次号</th>
                <th className="text-left py-2.5 px-3">蒸汽压(MPa)</th>
                <th className="text-left py-2.5 px-3">温度(°C)</th>
                <th className="text-left py-2.5 px-3">时长(min)</th>
                <th className="text-left py-2.5 px-3">装载量</th>
                <th className="text-left py-2.5 px-3">开始时间</th>
                <th className="text-left py-2.5 px-3">操作员</th>
                <th className="text-left py-2.5 px-3">状态</th>
              </tr>
            </thead>
            <tbody>
              {autoclaveVulcanizations.map((item) => (
                <tr key={item.id} className="border-b border-industrial-border/50 hover:bg-industrial-surface/50">
                  <td className="py-2.5 px-3 text-white font-mono">{item.batchNo}</td>
                  <td className={cn('py-2.5 px-3 font-mono', pressureColor(item.steamPressure))}>{item.steamPressure.toFixed(2)}</td>
                  <td className="py-2.5 px-3 text-white">{item.temperature}</td>
                  <td className="py-2.5 px-3 text-white">{item.duration}</td>
                  <td className="py-2.5 px-3 text-white">{item.loadCount}/{item.maxLoad}</td>
                  <td className="py-2.5 px-3 text-status-gray">{item.startTime}</td>
                  <td className="py-2.5 px-3 text-white">{item.operator}</td>
                  <td className="py-2.5 px-3">
                    <span className={cn('text-[10px] px-2 py-0.5 rounded-full text-white', statusMap[item.status].color)}>
                      {statusMap[item.status].label}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
