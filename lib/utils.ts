import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(date: Date | string) {
  const d = new Date(date)
  return d.toLocaleTimeString('th-TH', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  })
}

export function formatDate(date: Date | string) {
  const d = new Date(date)
  return d.toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function calculateMinutes(checkIn: string, workStartTime: string): number {
  const checkInTime = new Date(`2000-01-01T${checkIn}`)
  const workStart = new Date(`2000-01-01T${workStartTime}`)
  
  if (checkInTime <= workStart) return 0
  
  return Math.floor((checkInTime.getTime() - workStart.getTime()) / (1000 * 60))
}

export function calculateOvertimeMinutes(checkOut: string, workEndTime: string): number {
  const checkOutTime = new Date(`2000-01-01T${checkOut}`)
  const workEnd = new Date(`2000-01-01T${workEndTime}`)
  
  if (checkOutTime <= workEnd) return 0
  
  return Math.floor((checkOutTime.getTime() - workEnd.getTime()) / (1000 * 60))
}