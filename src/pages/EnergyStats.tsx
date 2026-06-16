import type { EnergyConsumption } from '@/types'
import { mockEnergyConsumptions, mockEnergyTrend } from '@/data/mockData'
import { cn } from '@/lib/utils'
import { Zap, Flame, Package, TrendingDown } from 'lucide-react'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
  ResponsiveContainer,
} from 'recharts'

const totalElectricity = mockEnergyConsumptions.reduce((s, e) => s + e.electricity, 0)
const totalSteam = mockEnergyConsumptions.reduce((s, e) => s + e.steam, 0)
const totalOutput = mockEnergyConsumptions.reduce((s, e) => s + e.output, 0)
const avgUnit = +(mockEnergyConsumptions.reduce((s, e) => s + e.unitConsumption, 0) / mockEnergyConsumptions.length).toFixed(2)

const kpis = [
  { label: '总用电量', value: totalElectricity, unit: 'kWh', icon: Zap, color: 'text-blue-400' },
  { label: '总蒸汽量', value: totalSteam, unit: 'kg', icon: Flame, color: 'text-orange-400' },
  { label: '总产量', value: totalOutput, unit: '件', icon: Package, color: 'text-emerald-400' },
  { label: '平均单耗', value: avgUnit, unit: '', icon: TrendingDown, color: 'text-amber-400' },
]

const ucColor = (v: number) =>
  v < 0.6 ? 'text-emerald-400' : v <= 0.7 ? 'text-amber-400' : 'text-red-400'

const ucBg = (v: number) =>
  v < 0.6 ? 'bg-emerald-400/10' : v <= 0.7 ? 'bg-amber-400/10' : 'bg-red-400/10'

const axisStyle = { tick: { fill: '#6B7280', fontSize: 12 }, axisLine: { stroke: '#2D3748' }, tickLine: { stroke: '#2D3748' } }

export default function EnergyStats() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-[#2D3748] bg-[#242830] p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{k.label}</span>
              <k.icon className={cn('h-5 w-5', k.color)} />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-amber-400">
              {k.value.toLocaleString()}
              <span className="ml-1 text-sm text-gray-500">{k.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-5">
          <h3 className="mb-4 text-sm font-medium text-gray-300">能耗趋势</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={mockEnergyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
              <XAxis dataKey="month" {...axisStyle} />
              <YAxis {...axisStyle} />
              <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 8, color: '#e5e7eb' }} />
              <Legend wrapperStyle={{ color: '#9ca3af' }} />
              <Area type="monotone" dataKey="electricity" name="用电(kWh)" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="steam" name="蒸汽(kg)" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-5">
          <h3 className="mb-4 text-sm font-medium text-gray-300">单耗趋势</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={mockEnergyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
              <XAxis dataKey="month" {...axisStyle} />
              <YAxis domain={[0.4, 0.9]} {...axisStyle} />
              <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 8, color: '#e5e7eb' }} />
              <ReferenceLine y={0.6} stroke="#10B981" strokeDasharray="6 3" label={{ value: '目标 0.6', fill: '#10B981', fontSize: 12 }} />
              <Line type="monotone" dataKey="unitConsumption" name="单耗" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4, fill: '#F59E0B' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-5">
        <h3 className="mb-4 text-sm font-medium text-gray-300">设备能耗明细</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2D3748] text-gray-400">
                <th className="px-4 py-3 text-left font-medium">设备编号</th>
                <th className="px-4 py-3 text-left font-medium">设备名称</th>
                <th className="px-4 py-3 text-right font-medium">用电(kWh)</th>
                <th className="px-4 py-3 text-right font-medium">蒸汽(kg)</th>
                <th className="px-4 py-3 text-right font-medium">产量(件)</th>
                <th className="px-4 py-3 text-right font-medium">单耗</th>
                <th className="px-4 py-3 text-right font-medium">日期</th>
              </tr>
            </thead>
            <tbody>
              {mockEnergyConsumptions.map((r: EnergyConsumption) => (
                <tr key={r.id} className="border-b border-[#2D3748]/50 text-gray-300">
                  <td className="px-4 py-3 font-mono text-blue-400">{r.equipmentId}</td>
                  <td className="px-4 py-3">{r.equipmentName}</td>
                  <td className="px-4 py-3 text-right font-mono">{r.electricity}</td>
                  <td className="px-4 py-3 text-right font-mono">{r.steam}</td>
                  <td className="px-4 py-3 text-right font-mono">{r.output}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn('rounded px-2 py-0.5 font-mono', ucColor(r.unitConsumption), ucBg(r.unitConsumption))}>
                      {r.unitConsumption.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-500">{r.recordDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-5">
        <h3 className="mb-4 text-sm font-medium text-gray-300">设备能耗对比</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={mockEnergyConsumptions}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
            <XAxis dataKey="equipmentId" {...axisStyle} />
            <YAxis {...axisStyle} />
            <Tooltip contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 8, color: '#e5e7eb' }} />
            <Legend wrapperStyle={{ color: '#9ca3af' }} />
            <Bar dataKey="electricity" name="用电(kWh)" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="steam" name="蒸汽(kg)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
