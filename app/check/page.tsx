import type { Metadata } from 'next'
import { DeviceCheck } from '@/components/device-check'

export const metadata: Metadata = { title: '폰 시험 화면' }

export default function Page() {
  return <DeviceCheck />
}
