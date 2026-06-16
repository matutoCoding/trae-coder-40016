import { Eye, CheckCircle, XCircle, Droplets, BoxSelect, User, Clock } from 'lucide-react'
import type { VisualInspection as VIType } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'

const passCount = (items: VIType[]) => items.filter((i) => i.result === 'pass').length
const failCount = (items: VIType[]) => items.filter((i) => i.result === 'fail').length
const passRate = (items: VIType[]) =>
  items.length ? ((passCount(items) / items.length) * 100).toFixed(1) : '0.0'

const ToleranceBar = ({ nominal, actual, tolerance }: { nominal: number; actual: number; tolerance: number }) => {
  const range = Math.max(nominal * 0.1, tolerance * 3)
  const min = nominal - range
  const max = nominal + range
  const scale = max - min
  const left = ((nominal - tolerance - min) / scale) * 100
  const right = ((nominal + tolerance - min) / scale) * 100
  const marker = ((actual - min) / scale) * 100
  const ok = Math.abs(actual - nominal) <= tolerance
  return (
    <div className="relative h-4 bg-industrial-dark rounded-full overflow-hidden">
      <div className="absolute top-0 h-full bg-status-green/20 rounded-full" style={{ left: `${left}%`, width: `${right - left}%` }} />
      <div className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 bg-amber-primary" style={{ left: `${((nominal - min) / scale) * 100}%` }} />
      <div
        className={cn('absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full', ok ? 'bg-status-green' : 'bg-status-red')}
        style={{ left: `${Math.min(Math.max(marker, 0), 100)}%`, transform: 'translate(-50%, -50%)' }}
      />
    </div>
  )
}

export default function VisualInspection() {
  const { visualInspections } = useAppStore()
  const stats = [
    { label: '合格数', value: passCount(visualInspections), color: 'text-status-green' },
    { label: '不合格数', value: failCount(visualInspections), color: 'text-status-red' },
    { label: '合格率(%)', value: passRate(visualInspections), color: 'text-amber-primary' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-industrial-card border border-industrial-border rounded-lg p-4">
            <div className="text-status-gray text-xs mb-1">{s.label}</div>
            <div className={cn('text-2xl font-semibold font-mono-data', s.color)}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {visualInspections.map((insp) => (
          <div key={insp.id} className="bg-industrial-card border border-industrial-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white font-medium">{insp.productNo}</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded text-xs font-medium',
                  insp.result === 'pass' ? 'bg-status-green/20 text-status-green' : 'bg-status-red/20 text-status-red'
                )}
              >
                {insp.result === 'pass' ? '合格' : '不合格'}
              </span>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-sm">
                {insp.bubbleCheck === 'pass' ? <Droplets className="w-4 h-4 text-status-green" /> : <Droplets className="w-4 h-4 text-status-red" />}
                <span className="text-status-gray">气泡检查</span>
                <span className={insp.bubbleCheck === 'pass' ? 'text-status-green' : 'text-status-red'}>
                  {insp.bubbleCheck === 'pass' ? '通过' : '未通过'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                {insp.shortFillCheck === 'pass' ? <BoxSelect className="w-4 h-4 text-status-green" /> : <BoxSelect className="w-4 h-4 text-status-red" />}
                <span className="text-status-gray">缺胶检查</span>
                <span className={insp.shortFillCheck === 'pass' ? 'text-status-green' : 'text-status-red'}>
                  {insp.shortFillCheck === 'pass' ? '通过' : '未通过'}
                </span>
              </div>
            </div>
            {insp.defectTypes.length > 0 && (
              <div className="flex gap-1.5 flex-wrap">
                {insp.defectTypes.map((d) => (
                  <span key={d} className="px-2 py-0.5 rounded bg-status-red/15 text-status-red text-xs">{d}</span>
                ))}
              </div>
            )}
            <div className="space-y-2">
              <div className="text-xs text-status-gray font-medium">尺寸检测</div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-status-gray border-b border-industrial-border">
                    <th className="text-left py-1 font-medium">尺寸名称</th>
                    <th className="text-right py-1 font-medium">标称值</th>
                    <th className="text-right py-1 font-medium">实测值</th>
                    <th className="text-right py-1 font-medium">公差</th>
                    <th className="text-right py-1 font-medium">结果</th>
                  </tr>
                </thead>
                <tbody>
                  {insp.dimensions.map((dim) => {
                    const ok = Math.abs(dim.actual - dim.nominal) <= dim.tolerance
                    return (
                      <tr key={dim.name} className="border-b border-industrial-border/50">
                        <td className="py-1 text-white">{dim.name}</td>
                        <td className="py-1 text-right font-mono-data text-status-gray">{dim.nominal}</td>
                        <td className="py-1 text-right font-mono-data text-white">{dim.actual}</td>
                        <td className="py-1 text-right font-mono-data text-status-gray">±{dim.tolerance}</td>
                        <td className={cn('py-1 text-right font-medium', ok ? 'text-status-green' : 'text-status-red')}>
                          {ok ? '合格' : '超差'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {insp.dimensions.map((dim) => (
                <ToleranceBar key={dim.name} nominal={dim.nominal} actual={dim.actual} tolerance={dim.tolerance} />
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-status-gray">
              <span className="flex items-center gap-1"><User className="w-3 h-3" />{insp.inspector}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{insp.inspectTime}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-industrial-surface text-status-gray text-xs">
              <th className="text-left px-4 py-2.5 font-medium">产品编号</th>
              <th className="text-center px-4 py-2.5 font-medium">气泡检查</th>
              <th className="text-center px-4 py-2.5 font-medium">缺胶检查</th>
              <th className="text-center px-4 py-2.5 font-medium">尺寸判定</th>
              <th className="text-center px-4 py-2.5 font-medium">检验员</th>
              <th className="text-center px-4 py-2.5 font-medium">检验时间</th>
              <th className="text-center px-4 py-2.5 font-medium">结果</th>
            </tr>
          </thead>
          <tbody>
            {visualInspections.map((insp) => (
              <tr key={insp.id} className="border-t border-industrial-border hover:bg-industrial-surface/50 transition-colors">
                <td className="px-4 py-2.5 text-white font-medium">{insp.productNo}</td>
                <td className="px-4 py-2.5 text-center">
                  {insp.bubbleCheck === 'pass' ? <CheckCircle className="w-4 h-4 text-status-green inline" /> : <XCircle className="w-4 h-4 text-status-red inline" />}
                </td>
                <td className="px-4 py-2.5 text-center">
                  {insp.shortFillCheck === 'pass' ? <CheckCircle className="w-4 h-4 text-status-green inline" /> : <XCircle className="w-4 h-4 text-status-red inline" />}
                </td>
                <td className="px-4 py-2.5 text-center">
                  <span className={cn('text-xs px-1.5 py-0.5 rounded', insp.dimensionResult === 'pass' ? 'bg-status-green/15 text-status-green' : insp.dimensionResult === 'fail' ? 'bg-status-red/15 text-status-red' : 'bg-amber-primary/15 text-amber-primary')}>
                    {insp.dimensionResult === 'pass' ? '合格' : insp.dimensionResult === 'fail' ? '不合格' : '边缘'}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-center text-status-gray">{insp.inspector}</td>
                <td className="px-4 py-2.5 text-center text-status-gray font-mono-data text-xs">{insp.inspectTime}</td>
                <td className="px-4 py-2.5 text-center">
                  <span className={cn('px-2 py-0.5 rounded text-xs font-medium', insp.result === 'pass' ? 'bg-status-green/20 text-status-green' : 'bg-status-red/20 text-status-red')}>
                    {insp.result === 'pass' ? '合格' : '不合格'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
