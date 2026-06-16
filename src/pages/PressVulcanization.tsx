import { Thermometer, Gauge, Activity, AlertTriangle } from 'lucide-react'
import type { PressVulcanization as PVType } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, ReferenceLine,
} from 'recharts'

const statusMap: Record<PVType['status'], { label: string; cls: string }> = {
  running: { label: '运行中', cls: 'bg-status-green text-white animate-pulse' },
  completed: { label: '已完成', cls: 'bg-status-gray text-white' },
  alarm: { label: '报警', cls: 'bg-status-red text-white animate-[breathe_2s_ease-in-out_infinite]' },
  waiting: { label: '等待中', cls: 'bg-status-blue text-white' },
}

const tempColor = (t: number) => t >= 170 ? 'text-status-red' : t >= 160 ? 'text-amber-primary' : 'text-status-green'

export default function PressVulcanization() {
  const records = useAppStore((s) => s.pressVulcanizations)
  const chartRecord = records.find((r) => r.status === 'running') ?? records.find((r) => r.status === 'completed')

  return (
    <div className="space-y-4 p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {records.map((r) => (
          <div key={r.id} className="bg-industrial-card border border-industrial-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">{r.moldNo}</p>
                <p className="text-xs text-status-gray">{r.batchNo}</p>
              </div>
              <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusMap[r.status].cls)}>
                {statusMap[r.status].label}
              </span>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-3xl font-mono font-bold text-white">{r.pressure.toFixed(1)}</span>
              <span className="text-sm text-status-gray mb-1">MPa</span>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className={cn('w-4 h-4', tempColor(r.temperature))} />
              <span className={cn('text-sm font-mono', tempColor(r.temperature))}>{r.temperature}°C</span>
            </div>
            {r.status === 'running' && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-status-gray">
                  <span>进度</span>
                  <span>{r.duration}min</span>
                </div>
                <div className="h-1.5 bg-industrial-surface rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-primary rounded-full transition-all"
                    style={{ width: `${Math.min(75, 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-industrial-card border border-industrial-border rounded-lg p-4">
          <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-primary" /> 温度曲线
          </h3>
          {chartRecord ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartRecord.tempCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
                <XAxis dataKey="time" stroke="#6B7280" tick={{ fontSize: 11 }} label={{ value: 'min', position: 'insideBottomRight', offset: -5, fill: '#6B7280', fontSize: 11 }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 11 }} domain={['auto', 180]} label={{ value: '°C', angle: -90, position: 'insideLeft', fill: '#6B7280', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 6, fontSize: 12 }} />
                <ReferenceLine y={170} stroke="#F59E0B" strokeDasharray="6 3" label={{ value: '170°C', fill: '#F59E0B', fontSize: 11 }} />
                <Line type="monotone" dataKey="temp" stroke="#10B981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : <p className="text-status-gray text-sm">暂无曲线数据</p>}
        </div>

        <div className="bg-industrial-card border border-industrial-border rounded-lg p-4">
          <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-amber-primary" /> 压力监控
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={records.map((r) => ({ name: r.moldNo, pressure: r.pressure, alarm: r.status === 'alarm' }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
              <XAxis dataKey="name" stroke="#6B7280" tick={{ fontSize: 11 }} />
              <YAxis stroke="#6B7280" tick={{ fontSize: 11 }} unit="MPa" />
              <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="pressure" radius={[4, 4, 0, 0]} fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {records.filter((r) => r.status === 'alarm').map((r) => (
              <span key={r.id} className="flex items-center gap-1 text-xs text-status-red animate-pulse">
                <AlertTriangle className="w-3 h-3" />{r.moldNo} 压力报警
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-lg p-4">
        <h3 className="text-sm font-medium text-white mb-3">批次管理</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-industrial-border text-status-gray text-left">
                <th className="pb-2 pr-4 font-medium">批次号</th>
                <th className="pb-2 pr-4 font-medium">模具号</th>
                <th className="pb-2 pr-4 font-medium">压力(MPa)</th>
                <th className="pb-2 pr-4 font-medium">温度(°C)</th>
                <th className="pb-2 pr-4 font-medium">时长(min)</th>
                <th className="pb-2 pr-4 font-medium">开始时间</th>
                <th className="pb-2 pr-4 font-medium">操作员</th>
                <th className="pb-2 font-medium">状态</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} className="border-b border-industrial-border/50 hover:bg-industrial-surface/50">
                  <td className="py-2 pr-4 text-white font-mono text-xs">{r.batchNo}</td>
                  <td className="py-2 pr-4 text-white">{r.moldNo}</td>
                  <td className="py-2 pr-4 font-mono text-amber-primary">{r.pressure.toFixed(1)}</td>
                  <td className={cn('py-2 pr-4 font-mono', tempColor(r.temperature))}>{r.temperature}</td>
                  <td className="py-2 pr-4 text-white">{r.duration}</td>
                  <td className="py-2 pr-4 text-status-gray text-xs">{r.startTime}</td>
                  <td className="py-2 pr-4 text-white">{r.operator}</td>
                  <td className="py-2">
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusMap[r.status].cls)}>
                      {statusMap[r.status].label}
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
