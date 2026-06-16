import { create } from 'zustand'
import type {
  RubberBatch,
  Mold,
  PressVulcanization,
  AutoclaveVulcanization,
  DemoldingRecord,
  VisualInspection,
  PhysicalTest,
} from '@/types'
import {
  mockRubberBatches,
  mockMolds,
  mockPressVulcanizations,
  mockAutoclaveVulcanizations,
  mockDemoldingRecords,
  mockVisualInspections,
  mockPhysicalTests,
} from '@/data/mockData'

interface AppStore {
  rubberBatches: RubberBatch[]
  molds: Mold[]
  pressVulcanizations: PressVulcanization[]
  autoclaveVulcanizations: AutoclaveVulcanization[]
  demoldingRecords: DemoldingRecord[]
  visualInspections: VisualInspection[]
  physicalTests: PhysicalTest[]
  addRubberBatch: (batch: RubberBatch) => void
  updateMoldStatus: (id: string, status: Mold['status']) => void
  addPressVulcanization: (record: PressVulcanization) => void
  addAutoclaveVulcanization: (record: AutoclaveVulcanization) => void
  addDemoldingRecord: (record: DemoldingRecord) => void
  addVisualInspection: (inspection: VisualInspection) => void
  addPhysicalTest: (test: PhysicalTest) => void
  updateDemoldingRecord: (id: string, updates: Partial<DemoldingRecord>) => void
}

export const useAppStore = create<AppStore>((set) => ({
  rubberBatches: mockRubberBatches,
  molds: mockMolds,
  pressVulcanizations: mockPressVulcanizations,
  autoclaveVulcanizations: mockAutoclaveVulcanizations,
  demoldingRecords: mockDemoldingRecords,
  visualInspections: mockVisualInspections,
  physicalTests: mockPhysicalTests,
  addRubberBatch: (batch) => set((s) => ({ rubberBatches: [...s.rubberBatches, batch] })),
  updateMoldStatus: (id, status) => set((s) => ({
    molds: s.molds.map((m) => (m.id === id ? { ...m, status } : m)),
  })),
  addPressVulcanization: (record) => set((s) => ({
    pressVulcanizations: [...s.pressVulcanizations, record],
  })),
  addAutoclaveVulcanization: (record) => set((s) => ({
    autoclaveVulcanizations: [...s.autoclaveVulcanizations, record],
  })),
  addDemoldingRecord: (record) => set((s) => ({
    demoldingRecords: [...s.demoldingRecords, record],
  })),
  addVisualInspection: (inspection) => set((s) => ({
    visualInspections: [...s.visualInspections, inspection],
  })),
  addPhysicalTest: (test) => set((s) => ({
    physicalTests: [...s.physicalTests, test],
  })),
  updateDemoldingRecord: (id, updates) => set((s) => ({
    demoldingRecords: s.demoldingRecords.map((r) => (r.id === id ? { ...r, ...updates } : r)),
  })),
}))
