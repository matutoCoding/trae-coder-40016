import type {
  RubberBatch,
  Mold,
  PressVulcanization,
  AutoclaveVulcanization,
  DemoldingRecord,
  VisualInspection,
  PhysicalTest,
  EnergyConsumption,
  TemperaturePoint,
  TaskItem,
} from '@/types'

export const mockRubberBatches: RubberBatch[] = [
  { id: '1', batchNo: 'RL-2026-0601', supplier: '云南橡胶集团', specification: 'NR-SMR20', weight: 2500, inspectionStatus: 'passed', receiveDate: '2026-06-15 08:30', operator: '张伟', location: 'A区-01' },
  { id: '2', batchNo: 'RL-2026-0602', supplier: '海南橡胶股份', specification: 'NR-SMR5', weight: 1800, inspectionStatus: 'passed', receiveDate: '2026-06-15 09:15', operator: '张伟', location: 'A区-02' },
  { id: '3', batchNo: 'RL-2026-0603', supplier: '泰国诗董橡胶', specification: 'SBR-1502', weight: 3200, inspectionStatus: 'pending', receiveDate: '2026-06-16 07:45', operator: '李明', location: 'A区-03' },
  { id: '4', batchNo: 'RL-2026-0604', supplier: '云南橡胶集团', specification: 'EPDM-4045', weight: 1500, inspectionStatus: 'failed', receiveDate: '2026-06-16 08:20', operator: '李明', location: 'A区-04' },
  { id: '5', batchNo: 'RL-2026-0605', supplier: '中化国际', specification: 'NBR-3305', weight: 2200, inspectionStatus: 'passed', receiveDate: '2026-06-16 09:00', operator: '王强', location: 'B区-01' },
  { id: '6', batchNo: 'RL-2026-0606', supplier: '海南橡胶股份', specification: 'CR-232', weight: 1600, inspectionStatus: 'passed', receiveDate: '2026-06-16 10:30', operator: '王强', location: 'B区-02' },
]

export const mockMolds: Mold[] = [
  { id: '1', moldNo: 'MJ-001', specification: 'O型圈 φ50×3.5', usageCount: 1250, maxUsage: 2000, status: 'in_use', preheatTemp: 160, preheatDuration: 30, currentTemp: 158, lastUsed: '2026-06-16' },
  { id: '2', moldNo: 'MJ-002', specification: '油封 φ80×10', usageCount: 890, maxUsage: 1500, status: 'preheating', preheatTemp: 170, preheatDuration: 25, currentTemp: 95, lastUsed: '2026-06-15' },
  { id: '3', moldNo: 'MJ-003', specification: '垫片 φ120×5', usageCount: 2100, maxUsage: 2000, status: 'maintenance', preheatTemp: 155, preheatDuration: 35, currentTemp: 25, lastUsed: '2026-06-14' },
  { id: '4', moldNo: 'MJ-004', specification: '波纹管 φ30×80', usageCount: 560, maxUsage: 1800, status: 'idle', preheatTemp: 165, preheatDuration: 20, currentTemp: 25, lastUsed: '2026-06-16' },
  { id: '5', moldNo: 'MJ-005', specification: '减震器 φ60×40', usageCount: 1780, maxUsage: 2000, status: 'in_use', preheatTemp: 150, preheatDuration: 30, currentTemp: 152, lastUsed: '2026-06-16' },
  { id: '6', moldNo: 'MJ-006', specification: '密封条 L500', usageCount: 340, maxUsage: 1200, status: 'preheating', preheatTemp: 175, preheatDuration: 28, currentTemp: 120, lastUsed: '2026-06-15' },
]

function generateTempCurve(): { time: number; temp: number }[] {
  const curve: { time: number; temp: number }[] = []
  let temp = 25
  for (let i = 0; i <= 60; i++) {
    if (i < 10) temp = 25 + (150 - 25) * (i / 10) * (0.8 + Math.random() * 0.4)
    else if (i < 50) temp = 148 + Math.random() * 4 - 2
    else temp = 150 - (150 - 40) * ((i - 50) / 10) * (0.8 + Math.random() * 0.4)
    curve.push({ time: i, temp: Math.round(temp * 10) / 10 })
  }
  return curve
}

export const mockPressVulcanizations: PressVulcanization[] = [
  { id: '1', batchNo: 'RL-2026-0601', moldNo: 'MJ-001', pressure: 15.2, temperature: 160, duration: 45, startTime: '2026-06-16 08:00', endTime: '2026-06-16 08:45', operator: '赵刚', status: 'completed', tempCurve: generateTempCurve() },
  { id: '2', batchNo: 'RL-2026-0602', moldNo: 'MJ-005', pressure: 18.5, temperature: 150, duration: 50, startTime: '2026-06-16 09:00', endTime: '', operator: '赵刚', status: 'running', tempCurve: generateTempCurve() },
  { id: '3', batchNo: 'RL-2026-0605', moldNo: 'MJ-002', pressure: 12.0, temperature: 170, duration: 40, startTime: '2026-06-16 07:30', endTime: '2026-06-16 08:10', operator: '钱进', status: 'completed', tempCurve: generateTempCurve() },
  { id: '4', batchNo: 'RL-2026-0606', moldNo: 'MJ-004', pressure: 20.0, temperature: 165, duration: 35, startTime: '2026-06-16 10:00', endTime: '', operator: '钱进', status: 'running', tempCurve: generateTempCurve() },
]

export const mockAutoclaveVulcanizations: AutoclaveVulcanization[] = [
  { id: '1', batchNo: 'RL-2026-0601', steamPressure: 0.6, temperature: 143, duration: 120, startTime: '2026-06-16 06:00', endTime: '2026-06-16 08:00', operator: '孙磊', status: 'completed', loadCount: 48, maxLoad: 60 },
  { id: '2', batchNo: 'RL-2026-0603', steamPressure: 0.55, temperature: 140, duration: 150, startTime: '2026-06-16 09:00', endTime: '', operator: '孙磊', status: 'running', loadCount: 55, maxLoad: 60 },
  { id: '3', batchNo: 'RL-2026-0605', steamPressure: 0.7, temperature: 147, duration: 100, startTime: '2026-06-16 10:30', endTime: '', operator: '周涛', status: 'running', loadCount: 40, maxLoad: 60 },
]

export const mockDemoldingRecords: DemoldingRecord[] = [
  { id: '1', vulcanizationId: '1', vulcanizationType: 'press', productNo: 'CP-2026-1001', demoldTime: '2026-06-16 08:50', operator: '吴斌', demoldQuality: 'good', trimMethod: 'machine', trimStatus: 'completed', flowStatus: 'completed' },
  { id: '2', vulcanizationId: '2', vulcanizationType: 'press', productNo: 'CP-2026-1002', demoldTime: '2026-06-16 08:55', operator: '吴斌', demoldQuality: 'good', trimMethod: 'manual', trimStatus: 'completed', flowStatus: 'inspecting' },
  { id: '3', vulcanizationId: '3', vulcanizationType: 'autoclave', productNo: 'CP-2026-1003', demoldTime: '2026-06-16 08:15', operator: '郑华', demoldQuality: 'defective', trimMethod: 'machine', trimStatus: 'pending', flowStatus: 'trimming' },
  { id: '4', vulcanizationId: '1', vulcanizationType: 'autoclave', productNo: 'CP-2026-1004', demoldTime: '2026-06-16 08:10', operator: '郑华', demoldQuality: 'good', trimMethod: 'cryogenic', trimStatus: 'completed', flowStatus: 'completed' },
  { id: '5', vulcanizationId: '3', vulcanizationType: 'press', productNo: 'CP-2026-1005', demoldTime: '2026-06-16 09:20', operator: '吴斌', demoldQuality: 'good', trimMethod: 'machine', trimStatus: 'pending', flowStatus: 'demolding' },
]

export const mockVisualInspections: VisualInspection[] = [
  {
    id: '1', demoldingId: '1', productNo: 'CP-2026-1001', bubbleCheck: 'pass', shortFillCheck: 'pass',
    defectTypes: [], dimensionResult: 'pass',
    dimensions: [
      { name: '外径', nominal: 50, actual: 50.05, tolerance: 0.2 },
      { name: '内径', nominal: 43, actual: 42.95, tolerance: 0.15 },
      { name: '截面', nominal: 3.5, actual: 3.48, tolerance: 0.1 },
    ],
    inspector: '陈静', inspectTime: '2026-06-16 09:30', result: 'pass',
  },
  {
    id: '2', demoldingId: '2', productNo: 'CP-2026-1002', bubbleCheck: 'fail', shortFillCheck: 'pass',
    defectTypes: ['表面气泡'], dimensionResult: 'pass',
    dimensions: [
      { name: '外径', nominal: 60, actual: 60.12, tolerance: 0.25 },
      { name: '内径', nominal: 50, actual: 49.88, tolerance: 0.2 },
      { name: '高度', nominal: 40, actual: 40.08, tolerance: 0.15 },
    ],
    inspector: '陈静', inspectTime: '2026-06-16 09:45', result: 'fail',
  },
  {
    id: '3', demoldingId: '4', productNo: 'CP-2026-1004', bubbleCheck: 'pass', shortFillCheck: 'pass',
    defectTypes: [], dimensionResult: 'pass',
    dimensions: [
      { name: '长度', nominal: 500, actual: 500.5, tolerance: 1.0 },
      { name: '宽度', nominal: 30, actual: 30.02, tolerance: 0.3 },
      { name: '厚度', nominal: 5, actual: 4.98, tolerance: 0.2 },
    ],
    inspector: '林芳', inspectTime: '2026-06-16 09:15', result: 'pass',
  },
]

export const mockPhysicalTests: PhysicalTest[] = [
  { id: '1', inspectionId: '1', productNo: 'CP-2026-1001', hardness: 72, hardnessPass: true, agingCondition: '100°C×70h', agingDuration: 70, agingResult: 'pass', tensileStrength: 18.5, elongation: 420, tester: '杨明', testDate: '2026-06-16', result: 'pass' },
  { id: '2', inspectionId: '2', productNo: 'CP-2026-1002', hardness: 78, hardnessPass: false, agingCondition: '100°C×70h', agingDuration: 70, agingResult: 'fail', tensileStrength: 15.2, elongation: 350, tester: '杨明', testDate: '2026-06-16', result: 'fail' },
  { id: '3', inspectionId: '3', productNo: 'CP-2026-1004', hardness: 65, hardnessPass: true, agingCondition: '125°C×22h', agingDuration: 22, agingResult: 'pass', tensileStrength: 20.1, elongation: 480, tester: '何磊', testDate: '2026-06-16', result: 'pass' },
]

export const mockEnergyConsumptions: EnergyConsumption[] = [
  { id: '1', equipmentId: 'PB-01', equipmentName: '1#平板硫化机', electricity: 85, steam: 120, output: 320, unitConsumption: 0.64, recordDate: '2026-06-16' },
  { id: '2', equipmentId: 'PB-02', equipmentName: '2#平板硫化机', electricity: 92, steam: 135, output: 350, unitConsumption: 0.65, recordDate: '2026-06-16' },
  { id: '3', equipmentId: 'PB-03', equipmentName: '3#平板硫化机', electricity: 78, steam: 110, output: 280, unitConsumption: 0.67, recordDate: '2026-06-16' },
  { id: '4', equipmentId: 'GJ-01', equipmentName: '1#硫化罐', electricity: 45, steam: 280, output: 480, unitConsumption: 0.68, recordDate: '2026-06-16' },
  { id: '5', equipmentId: 'GJ-02', equipmentName: '2#硫化罐', electricity: 42, steam: 265, output: 450, unitConsumption: 0.68, recordDate: '2026-06-16' },
]

export const mockTemperatureData: TemperaturePoint[] = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  temp1: 150 + Math.sin(i / 4) * 5 + (Math.random() - 0.5) * 3,
  temp2: 143 + Math.cos(i / 3) * 4 + (Math.random() - 0.5) * 2,
  temp3: 165 + Math.sin(i / 5) * 6 + (Math.random() - 0.5) * 4,
}))

export const mockTasks: TaskItem[] = [
  { id: '1', title: '批次RL-2026-0603待检验', module: 'receiving', priority: 'high', status: 'pending', time: '07:45' },
  { id: '2', title: 'MJ-002预热中，预计15分钟完成', module: 'mold-preparation', priority: 'medium', status: 'in_progress', time: '09:20' },
  { id: '3', title: '2#平板硫化机压力偏高预警', module: 'press-vulcanization', priority: 'high', status: 'pending', time: '09:35' },
  { id: '4', title: '1#硫化罐蒸汽压力接近上限', module: 'autoclave-vulcanization', priority: 'high', status: 'pending', time: '10:10' },
  { id: '5', title: 'CP-2026-1005等待脱模', module: 'demolding', priority: 'medium', status: 'pending', time: '09:20' },
  { id: '6', title: 'CP-2026-1002气泡缺陷待复检', module: 'visual-inspection', priority: 'high', status: 'pending', time: '09:45' },
  { id: '7', title: '3批次硬度抽检待安排', module: 'physical-testing', priority: 'low', status: 'pending', time: '10:00' },
  { id: '8', title: 'MJ-003模具寿命到期需维护', module: 'mold-preparation', priority: 'medium', status: 'pending', time: '08:00' },
]

export const mockEnergyTrend = Array.from({ length: 12 }, (_, i) => ({
  month: `${i + 1}月`,
  electricity: 2400 + Math.random() * 600,
  steam: 3200 + Math.random() * 800,
  output: 12000 + Math.random() * 3000,
  unitConsumption: 0.55 + Math.random() * 0.2,
}))

export const mockHardnessDistribution = Array.from({ length: 50 }, () => ({
  value: 65 + Math.random() * 15,
}))
