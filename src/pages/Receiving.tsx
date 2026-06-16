import { useState } from 'react'
import type { RubberBatch } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { cn } from '@/lib/utils'
import { Plus, Search, Filter, X } from 'lucide-react'

const statusMap: Record<RubberBatch['inspectionStatus'], { label: string; cls: string }> = {
  pending: { label: '待检验', cls: 'bg-status-orange/20 text-status-orange' },
  passed: { label: '已通过', cls: 'bg-status-green/20 text-status-green' },
  failed: { label: '不合格', cls: 'bg-status-red/20 text-status-red' },
}

const initForm = { batchNo: '', supplier: '', specification: '', weight: '', operator: '', location: '' }

export default function Receiving() {
  const { rubberBatches, addRubberBatch } = useAppStore()
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(initForm)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const total = rubberBatches.length
  const pending = rubberBatches.filter((b) => b.inspectionStatus === 'pending').length
  const passed = rubberBatches.filter((b) => b.inspectionStatus === 'passed').length

  const filtered = rubberBatches.filter((b) => {
    const matchSearch = b.batchNo.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || b.inspectionStatus === statusFilter
    return matchSearch && matchStatus
  })

  const handleSubmit = () => {
    if (!form.batchNo || !form.supplier || !form.weight) return
    addRubberBatch({
      id: Date.now().toString(),
      batchNo: form.batchNo,
      supplier: form.supplier,
      specification: form.specification,
      weight: Number(form.weight),
      inspectionStatus: 'pending',
      receiveDate: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      operator: form.operator,
      location: form.location,
    })
    setForm(initForm)
    setShowModal(false)
  }

  const statCards = [
    { label: '总批次', value: total, color: 'text-amber-primary' },
    { label: '待检验', value: pending, color: 'text-status-orange' },
    { label: '已通过', value: passed, color: 'text-status-green' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">半成品接收</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 bg-amber-primary hover:bg-amber-dark text-industrial-dark font-medium px-4 py-2 rounded-lg text-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          新增接收
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="bg-industrial-card border border-industrial-border rounded-lg px-4 py-3">
            <p className="text-xs text-status-gray">{s.label}</p>
            <p className={cn('text-2xl font-bold font-mono mt-0.5', s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-status-gray" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索批次号..."
            className="w-full bg-industrial-surface border border-industrial-border rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-status-gray focus:outline-none focus:border-amber-primary/50"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-industrial-surface border border-industrial-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
        >
          <option value="all">全部状态</option>
          <option value="pending">待检验</option>
          <option value="passed">已通过</option>
          <option value="failed">不合格</option>
        </select>
        <input
          type="date"
          className="bg-industrial-surface border border-industrial-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
        />
      </div>

      <div className="bg-industrial-card border border-industrial-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-industrial-border text-status-gray text-xs">
              <th className="text-left px-4 py-3 font-medium">批次号</th>
              <th className="text-left px-4 py-3 font-medium">供应商</th>
              <th className="text-left px-4 py-3 font-medium">规格</th>
              <th className="text-right px-4 py-3 font-medium">重量(kg)</th>
              <th className="text-center px-4 py-3 font-medium">检验状态</th>
              <th className="text-left px-4 py-3 font-medium">接收时间</th>
              <th className="text-left px-4 py-3 font-medium">操作员</th>
              <th className="text-left px-4 py-3 font-medium">库位</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr
                key={b.id}
                className={cn(
                  'border-b border-industrial-border/50 hover:bg-industrial-surface/60 transition-colors',
                  i % 2 === 1 && 'bg-industrial-surface/30'
                )}
              >
                <td className="px-4 py-3 font-mono text-amber-light">{b.batchNo}</td>
                <td className="px-4 py-3">{b.supplier}</td>
                <td className="px-4 py-3">{b.specification}</td>
                <td className="px-4 py-3 text-right font-mono">{b.weight.toLocaleString()}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusMap[b.inspectionStatus].cls)}>
                    {statusMap[b.inspectionStatus].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-status-gray">{b.receiveDate}</td>
                <td className="px-4 py-3">{b.operator}</td>
                <td className="px-4 py-3">{b.location}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="text-center py-8 text-status-gray">暂无数据</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setShowModal(false)}>
          <div className="bg-industrial-card border border-industrial-border rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-white">新增半成品接收</h3>
              <button onClick={() => setShowModal(false)} className="text-status-gray hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              {([
                ['batchNo', '批次号', 'text'],
                ['supplier', '供应商', 'text'],
                ['specification', '规格', 'text'],
                ['weight', '重量(kg)', 'number'],
                ['operator', '操作员', 'text'],
                ['location', '库位', 'text'],
              ] as const).map(([key, label, type]) => (
                <div key={key}>
                  <label className="block text-xs text-status-gray mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full bg-industrial-surface border border-industrial-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-primary/50"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              className="w-full mt-5 bg-amber-primary hover:bg-amber-dark text-industrial-dark font-medium py-2.5 rounded-lg text-sm transition-colors"
            >
              确认接收
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
