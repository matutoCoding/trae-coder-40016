export interface RubberBatch {
  id: string
  batchNo: string
  supplier: string
  specification: string
  weight: number
  inspectionStatus: 'pending' | 'passed' | 'failed'
  receiveDate: string
  operator: string
  location: string
}

export interface Mold {
  id: string
  moldNo: string
  specification: string
  usageCount: number
  maxUsage: number
  status: 'idle' | 'preheating' | 'in_use' | 'maintenance'
  preheatTemp: number
  preheatDuration: number
  currentTemp: number
  lastUsed: string
}

export interface PressVulcanization {
  id: string
  batchNo: string
  moldNo: string
  pressure: number
  temperature: number
  duration: number
  startTime: string
  endTime: string
  operator: string
  status: 'waiting' | 'running' | 'completed' | 'alarm'
  tempCurve: { time: number; temp: number }[]
}

export interface AutoclaveVulcanization {
  id: string
  batchNo: string
  steamPressure: number
  temperature: number
  duration: number
  startTime: string
  endTime: string
  operator: string
  status: 'waiting' | 'running' | 'completed' | 'alarm'
  loadCount: number
  maxLoad: number
}

export interface DemoldingRecord {
  id: string
  vulcanizationId: string
  vulcanizationType: 'press' | 'autoclave'
  productNo: string
  demoldTime: string
  operator: string
  demoldQuality: 'good' | 'defective'
  trimMethod: 'manual' | 'machine' | 'cryogenic'
  trimStatus: 'pending' | 'completed'
  flowStatus: 'demolding' | 'trimming' | 'inspecting' | 'completed'
}

export interface VisualInspection {
  id: string
  demoldingId: string
  productNo: string
  bubbleCheck: 'pass' | 'fail'
  shortFillCheck: 'pass' | 'fail'
  defectTypes: string[]
  dimensionResult: 'pass' | 'fail' | 'marginal'
  dimensions: { name: string; nominal: number; actual: number; tolerance: number }[]
  inspector: string
  inspectTime: string
  result: 'pass' | 'fail'
}

export interface PhysicalTest {
  id: string
  inspectionId: string
  productNo: string
  hardness: number
  hardnessPass: boolean
  agingCondition: string
  agingDuration: number
  agingResult: 'pass' | 'fail'
  tensileStrength: number
  elongation: number
  tester: string
  testDate: string
  result: 'pass' | 'fail'
}

export interface EnergyConsumption {
  id: string
  equipmentId: string
  equipmentName: string
  electricity: number
  steam: number
  output: number
  unitConsumption: number
  recordDate: string
}

export interface TemperaturePoint {
  time: string
  temp1: number
  temp2: number
  temp3: number
}

export interface TaskItem {
  id: string
  title: string
  module: string
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in_progress'
  time: string
}
