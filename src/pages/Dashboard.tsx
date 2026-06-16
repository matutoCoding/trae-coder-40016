import { Box, Thermometer, Activity, Zap } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { mockTemperatureData, mockTasks, mockPressVulcanizations, mockAutoclaveVulcanizations } from '@/data/mockData'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'
import type { TaskItem } from '@/types'

const kpis = [
  { label: '今日产量', value: '1,280', unit: '件', icon: Box, trend: '↑ 8.2%', up: true, color: 'text-amber-400' },
  { label: '在制批次', value: '12', unit: '批', icon: Activity, trend: '↑ 2批', up: true, color: 'text-blue-400' },
  { label: '合格率', value: '96.8', unit: '%', icon: Thermometer, trend: '↓ 0.3%', up: false, color: 'text-emerald-400' },
  { label: '今日能耗', value: '542', unit: 'kWh', icon: Zap, trend: '↓ 5.1%', up: false, color: 'text-yellow-400' },
]

const priorityStyle: Record<TaskItem['priority'], string> = {
  high: 'bg-red-500',
  medium: 'bg-amber-500',
  low: 'bg-gray-500',
}

const statusCfg: Record<string, { label: string; dot: string; glow?: string }> = {
  running: { label: '运行中', dot: 'bg-emerald-400', glow: 'shadow-[0_0_8px_rgba(16,185,129,0.5)]' },
  idle: { label: '空闲', dot: 'bg-gray-400' },
  alarm: { label: '报警', dot: 'bg-red-500', glow: 'shadow-[0_0_10px_rgba(239,68,68,0.6)]' },
  completed: { label: '已完成', dot: 'bg-blue-400' },
  waiting: { label: '等待中', dot: 'bg-gray-400' },
}

function EquipmentCard({ name, status }: { name: string; status: string }) {
  const cfg = statusCfg[status] ?? statusCfg.idle
  return (
    <div className={cn(
      'flex items-center gap-2 rounded-lg border border-[#2D3748] bg-[#242830] px-3 py-2',
      cfg.glow,
    )}>
      <span className={cn('h-2 w-2 rounded-full', cfg.dot)} />
      <span className="text-xs text-gray-300">{name}</span>
      <span className="ml-auto text-xs text-gray-500">{cfg.label}</span>
    </div>
  )
}

export default function Dashboard() {
  const { pressVulcanizations, autoclaveVulcanizations } = useAppStore()

  const pressEquip = pressVulcanizations.map((p, i) => ({
    name: `${i + 1}#平板机`,
    status: p.status === 'running' ? 'running' : p.status === 'alarm' ? 'alarm' : 'idle',
  }))
  const autoclaveEquip = autoclaveVulcanizations.map((a, i) => ({
    name: `${i + 1}#硫化罐`,
    status: a.status === 'running' ? 'running' : a.status === 'alarm' ? 'alarm' : 'idle',
  }))
  const allEquip = [...pressEquip, ...autoclaveEquip]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-[#2D3748] bg-[#242830] p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <kpi.icon className={cn('h-4 w-4', kpi.color)} />
              <span className="text-xs">{kpi.label}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-mono text-2xl font-bold text-white">{kpi.value}</span>
              <span className="text-xs text-gray-500">{kpi.unit}</span>
            </div>
            <div className={cn('mt-1 text-xs', kpi.up ? 'text-emerald-400' : 'text-red-400')}>
              {kpi.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#2D3748] bg-[#242830] p-4">
        <h3 className="mb-3 text-sm font-medium text-gray-300">实时温度曲线</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={mockTemperatureData}>
            <CartesianGrid stroke="#2D3748" strokeDasharray="3 3" />
            <XAxis dataKey="time" stroke="#6B7280" tick={{ fontSize: 11 }} />
            <YAxis stroke="#6B7280" tick={{ fontSize: 11 }} domain={[130, 180]} />
            <Tooltip
              contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <ReferenceLine y={170} stroke="#F59E0B" strokeDasharray="6 3" label={{ value: '170°C', fill: '#F59E0B', fontSize: 11 }} />
            <Line type="monotone" dataKey="temp1" stroke="#10B981" strokeWidth={2} dot={false} name="温度1" />
            <Line type="monotone" dataKey="temp2" stroke="#3B82F6" strokeWidth={2} dot={false} name="温度2" />
            <Line type="monotone" dataKey="temp3" stroke="#F97316" strokeWidth={2} dot={false} name="温度3" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#2D3748] bg-[#242830] p-4">
          <h3 className="mb-3 text-sm font-medium text-gray-300">待办任务</h3>
          <div className="space-y-2 max-h-[260px] overflow-y-auto">
            {mockTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 rounded-lg bg-[#2A2E35] px-3 py-2">
                <span className={cn('h-2 w-2 shrink-0 rounded-full', priorityStyle[task.priority])} />
                <span className="text-xs text-gray-500 shrink-0">{task.time}</span>
                <span className="flex-1 truncate text-sm text-gray-200">{task.title}</span>
                <span className="shrink-0 text-xs text-amber-500/70">{task.module}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#2D3748] bg-[#242830] p-4">
          <h3 className="mb-3 text-sm font-medium text-gray-300">设备状态</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {allEquip.map((eq) => (
              <EquipmentCard key={eq.name} {...eq} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
