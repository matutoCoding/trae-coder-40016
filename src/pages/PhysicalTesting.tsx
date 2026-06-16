import type { PhysicalTest } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'
import { mockHardnessDistribution } from '@/data/mockData'
import { Activity, CheckCircle, BarChart3 } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell,
} from 'recharts'

const bins = ['60-65', '65-70', '70-75', '75-80', '80-85']

function buildHistogram() {
  const counts = [0, 0, 0, 0, 0]
  mockHardnessDistribution.forEach(({ value }) => {
    if (value < 65) counts[0]++
    else if (value < 70) counts[1]++
    else if (value < 75) counts[2]++
    else if (value < 80) counts[3]++
    else counts[4]++
  })
  return bins.map((range, i) => ({ range, count: counts[i], index: i }))
}

const barColor = (i: number) => {
  if (i === 0 || i === 4) return '#EF4444'
  if (i === 3) return '#F59E0B'
  return '#10B981'
}

function PassBadge({ pass }: { pass: boolean }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
      pass ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400',
    )}>
      {pass ? '合格' : '不合格'}
    </span>
  )
}

function StatCard({ icon: Icon, label, value, unit, color }: {
  icon: React.ElementType; label: string; value: string | number; unit?: string; color: string
}) {
  return (
    <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-4">
      <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
        <Icon size={16} style={{ color }} />{label}
      </div>
      <div className="text-2xl font-bold" style={{ color }}>{value}<span className="text-sm text-gray-500 ml-1">{unit}</span></div>
    </div>
  )
}

export default function PhysicalTesting() {
  const { physicalTests } = useAppStore()
  const total = physicalTests.length
  const passCount = physicalTests.filter((t) => t.result === 'pass').length
  const passRate = total > 0 ? ((passCount / total) * 100).toFixed(1) : '0'
  const avgHardness = total > 0
    ? (physicalTests.reduce((s, t) => s + t.hardness, 0) / total).toFixed(1)
    : '0'

  const histogram = buildHistogram()

  const columns = ['产品编号', '硬度(ShA)', '硬度判定', '老化条件', '老化结果', '拉伸强度(MPa)', '断裂伸长率(%)', '试验员', '日期', '综合判定'] as const

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Activity} label="抽检总数" value={total} unit="件" color="#3B82F6" />
        <StatCard icon={CheckCircle} label="合格率" value={passRate} unit="%" color="#10B981" />
        <StatCard icon={BarChart3} label="硬度均值" value={avgHardness} unit="ShA" color="#F59E0B" />
      </div>

      <div className="rounded-lg border border-[#2D3748] bg-[#242830] p-4">
        <h3 className="text-sm font-medium text-gray-300 mb-4">硬度分布直方图</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={histogram} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
            <XAxis dataKey="range" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ background: '#242830', border: '1px solid #2D3748', borderRadius: 6, color: '#E5E7EB' }}
              labelFormatter={(l) => `硬度范围: ${l}`}
              formatter={(v: number) => [`${v} 件`, '数量']}
            />
            <ReferenceLine x={1} stroke="#10B981" strokeDasharray="4 4" label={{ value: '下限65', fill: '#10B981', fontSize: 11, position: 'top' }} />
            <ReferenceLine x={3} stroke="#EF4444" strokeDasharray="4 4" label={{ value: '上限75', fill: '#EF4444', fontSize: 11, position: 'top' }} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {histogram.map((entry) => (
                <Cell key={entry.range} fill={barColor(entry.index)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">老化试验记录</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {physicalTests.map((t) => (
            <div key={t.id} className="rounded-lg border border-[#2D3748] bg-[#242830] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{t.productNo}</span>
                <PassBadge pass={t.agingResult === 'pass'} />
              </div>
              <div className="text-xs text-gray-500">
                老化条件：<span className="text-gray-300">{t.agingCondition}</span>
              </div>
              <div className="text-xs text-gray-500">
                持续时间：<span className="text-gray-300">{t.agingDuration}h</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>试验员：{t.tester}</span>
                <span>{t.testDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-[#2D3748] bg-[#242830] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2D3748] bg-[#2A2E35]">
                {columns.map((c) => (
                  <th key={c} className="px-3 py-2.5 text-left text-xs font-medium text-gray-400 whitespace-nowrap">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {physicalTests.map((t) => (
                <tr key={t.id} className="border-b border-[#2D3748]/50 hover:bg-[#2A2E35]/50">
                  <td className="px-3 py-2 text-gray-300 whitespace-nowrap">{t.productNo}</td>
                  <td className="px-3 py-2 text-gray-300">{t.hardness}</td>
                  <td className="px-3 py-2"><PassBadge pass={t.hardnessPass} /></td>
                  <td className="px-3 py-2 text-gray-300 whitespace-nowrap">{t.agingCondition}</td>
                  <td className="px-3 py-2"><PassBadge pass={t.agingResult === 'pass'} /></td>
                  <td className="px-3 py-2 text-gray-300">{t.tensileStrength}</td>
                  <td className="px-3 py-2 text-gray-300">{t.elongation}</td>
                  <td className="px-3 py-2 text-gray-300">{t.tester}</td>
                  <td className="px-3 py-2 text-gray-400 whitespace-nowrap">{t.testDate}</td>
                  <td className="px-3 py-2"><PassBadge pass={t.result === 'pass'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
