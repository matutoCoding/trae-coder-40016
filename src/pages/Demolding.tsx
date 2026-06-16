import { Clock, Scissors, ClipboardCheck, CheckCircle2, ArrowRight } from 'lucide-react'
import type { DemoldingRecord } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'

const flowSteps = ['demolding', 'trimming', 'inspecting', 'completed'] as const
const flowLabels: Record<DemoldingRecord['flowStatus'], string> = {
  demolding: '待脱模', trimming: '修整中', inspecting: '待检验', completed: '已完成',
}
const trimLabels: Record<DemoldingRecord['trimMethod'], string> = {
  manual: '手工', machine: '机加工', cryogenic: '冷冻',
}
const trimStatusLabels: Record<DemoldingRecord['trimStatus'], string> = {
  pending: '待修整', completed: '已完成',
}
const vulcLabels: Record<DemoldingRecord['vulcanizationType'], string> = {
  press: '平板', autoclave: '硫化罐',
}

const statCards = [
  { key: 'demolding' as const, label: '待脱模', icon: Clock, color: 'text-amber-primary' },
  { key: 'trimming' as const, label: '修整中', icon: Scissors, color: 'text-status-blue' },
  { key: 'inspecting' as const, label: '待检验', icon: ClipboardCheck, color: 'text-status-orange' },
  { key: 'completed' as const, label: '已完成', icon: CheckCircle2, color: 'text-status-green' },
]

function FlowIndicator({ status }: { status: DemoldingRecord['flowStatus'] }) {
  const idx = flowSteps.indexOf(status)
  return (
    <div className="flex items-center gap-1">
      {flowSteps.map((step, i) => (
        <div key={step} className="flex items-center gap-1">
          <span className={cn(
            'text-[10px] px-1.5 py-0.5 rounded',
            i < idx ? 'bg-status-green/20 text-status-green' :
            i === idx ? 'bg-amber-primary/20 text-amber-primary' :
            'bg-industrial-surface text-status-gray'
          )}>
            {step === 'demolding' ? '脱模' : step === 'trimming' ? '修整' : step === 'inspecting' ? '检验' : '完成'}
          </span>
          {i < 3 && <ArrowRight className="w-3 h-3 text-status-gray/40" />}
        </div>
      ))}
    </div>
  )
}

export default function Demolding() {
  const { demoldingRecords, updateDemoldingRecord } = useAppStore()
  const counts = flowSteps.reduce((acc, s) => {
    acc[s] = demoldingRecords.filter((r) => r.flowStatus === s).length
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {statCards.map((c) => (
          <div key={c.key} className="bg-industrial-card border border-industrial-border rounded-lg p-4 flex items-center gap-3">
            <c.icon className={cn('w-8 h-8', c.color)} />
            <div>
              <p className="text-xs text-status-gray">{c.label}</p>
              <p className="text-xl font-mono font-semibold text-white">{counts[c.key]}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-lg p-5">
        <h3 className="text-sm font-medium text-white mb-4">脱模时间线</h3>
        <div className="relative ml-4">
          {demoldingRecords.map((r, i) => (
            <div key={r.id} className="flex gap-4 pb-6 last:pb-0">
              <div className="w-16 flex-shrink-0 text-right">
                <span className="text-xs font-mono text-status-gray">{r.demoldTime.split(' ')[1]}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className={cn(
                  'w-3 h-3 rounded-full flex-shrink-0',
                  r.demoldQuality === 'good' ? 'bg-status-green' : 'bg-status-red'
                )} />
                {i < demoldingRecords.length - 1 && (
                  <div className="w-px flex-1 bg-industrial-border mt-1" />
                )}
              </div>
              <div className="flex-1 bg-industrial-surface border border-industrial-border rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white font-medium">{r.productNo}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-[10px] px-1.5 py-0.5 rounded',
                      r.vulcanizationType === 'press' ? 'bg-status-blue/20 text-status-blue' : 'bg-amber-primary/20 text-amber-primary'
                    )}>
                      {vulcLabels[r.vulcanizationType]}
                    </span>
                    <span className={cn(
                      'text-[10px] px-1.5 py-0.5 rounded',
                      r.demoldQuality === 'good' ? 'bg-status-green/20 text-status-green' : 'bg-status-red/20 text-status-red'
                    )}>
                      {r.demoldQuality === 'good' ? '合格' : '缺陷'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-status-gray">
                  <span>{trimLabels[r.trimMethod]} | {trimStatusLabels[r.trimStatus]}</span>
                  <FlowIndicator status={r.flowStatus} />
                </div>
                <div className="flex gap-2 pt-1">
                  {r.flowStatus === 'demolding' && (
                    <button
                      onClick={() => updateDemoldingRecord(r.id, { flowStatus: 'trimming' })}
                      className="text-[10px] px-2.5 py-1 rounded bg-amber-primary/20 text-amber-primary hover:bg-amber-primary/30 transition-colors"
                    >
                      确认脱模
                    </button>
                  )}
                  {r.trimStatus === 'pending' && r.flowStatus === 'trimming' && (
                    <button
                      onClick={() => updateDemoldingRecord(r.id, { trimStatus: 'completed', flowStatus: 'inspecting' })}
                      className="text-[10px] px-2.5 py-1 rounded bg-status-blue/20 text-status-blue hover:bg-status-blue/30 transition-colors"
                    >
                      开始修整
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-lg p-5">
        <h3 className="text-sm font-medium text-white mb-4">产品流转追踪</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-industrial-border">
                {['产品编号', '硫化类型', '脱模时间', '操作员', '脱模质量', '修整方式', '修整状态', '流转状态'].map((h) => (
                  <th key={h} className="text-left py-2 px-3 text-status-gray font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demoldingRecords.map((r) => (
                <tr key={r.id} className="border-b border-industrial-border/50 hover:bg-industrial-surface/50">
                  <td className="py-2 px-3 text-white font-mono">{r.productNo}</td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px]',
                      r.vulcanizationType === 'press' ? 'bg-status-blue/20 text-status-blue' : 'bg-amber-primary/20 text-amber-primary'
                    )}>{vulcLabels[r.vulcanizationType]}</span>
                  </td>
                  <td className="py-2 px-3 font-mono text-status-gray">{r.demoldTime}</td>
                  <td className="py-2 px-3 text-status-gray">{r.operator}</td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px]',
                      r.demoldQuality === 'good' ? 'bg-status-green/20 text-status-green' : 'bg-status-red/20 text-status-red'
                    )}>{r.demoldQuality === 'good' ? '合格' : '缺陷'}</span>
                  </td>
                  <td className="py-2 px-3 text-status-gray">{trimLabels[r.trimMethod]}</td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px]',
                      r.trimStatus === 'completed' ? 'bg-status-green/20 text-status-green' : 'bg-status-orange/20 text-status-orange'
                    )}>{trimStatusLabels[r.trimStatus]}</span>
                  </td>
                  <td className="py-2 px-3">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px]',
                      r.flowStatus === 'completed' ? 'bg-status-green/20 text-status-green' :
                      r.flowStatus === 'demolding' ? 'bg-amber-primary/20 text-amber-primary' :
                      r.flowStatus === 'trimming' ? 'bg-status-blue/20 text-status-blue' :
                      'bg-status-orange/20 text-status-orange'
                    )}>{flowLabels[r.flowStatus]}</span>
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
