// In-memory database for demo purposes
// In production, use PostgreSQL, MongoDB, or other database

import { Employee, LineUser, AttendanceRecord } from '@/types'

// Sample data
export const employees: Employee[] = [
  {
    id: 'emp1',
    name: 'สมชาย ใจดี',
    phone: '0812345678',
    position: 'Developer',
    role: 'EMPLOYEE',
    workStartTime: '09:00',
    workEndTime: '18:00',
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 'emp2',
    name: 'สมหญิง รักงาน',
    phone: '0876543210',
    position: 'Designer',
    role: 'EMPLOYEE',
    workStartTime: '09:00',
    workEndTime: '18:00',
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 'hr1',
    name: 'นางสาวเอชอาร์ ผู้จัดการ',
    phone: '0899999999',
    position: 'HR Manager',
    role: 'HR',
    workStartTime: '08:30',
    workEndTime: '17:30',
    isActive: true,
    createdAt: new Date(),
  }
]

export const lineUsers: LineUser[] = []

export const attendanceRecords: AttendanceRecord[] = []

// Database operations
export const db = {
  // Employee operations
  findEmployeeByPhone: (phone: string) => 
    employees.find(emp => emp.phone === phone && emp.isActive),
  
  findEmployeeById: (id: string) => 
    employees.find(emp => emp.id === id),
  
  getAllEmployees: () => 
    employees.filter(emp => emp.isActive),
  
  createEmployee: (employee: Omit<Employee, 'id' | 'createdAt'>) => {
    const newEmployee: Employee = {
      ...employee,
      role: employee.role || 'EMPLOYEE',
      id: `emp${Date.now()}`,
      createdAt: new Date(),
    }
    employees.push(newEmployee)
    return newEmployee
  },

  // LineUser operations
  findLineUserByUserId: (lineUserId: string) =>
    lineUsers.find(user => user.lineUserId === lineUserId),
  
  createLineUser: (lineUserId: string, employeeId: string) => {
    const newLineUser: LineUser = {
      id: `lu${Date.now()}`,
      lineUserId,
      employeeId,
      verified: true,
      createdAt: new Date(),
    }
    lineUsers.push(newLineUser)
    return newLineUser
  },

  // Attendance operations
  getTodayAttendance: (employeeId: string) => {
    const today = new Date().toISOString().split('T')[0]
    return attendanceRecords.find(
      record => record.employeeId === employeeId && record.date === today
    )
  },

  createOrUpdateAttendance: (employeeId: string, type: 'checkIn' | 'checkOut') => {
    const today = new Date().toISOString().split('T')[0]
    const now = new Date()
    const currentTime = now.toTimeString().slice(0, 5) // "HH:MM"
    
    let record = attendanceRecords.find(
      r => r.employeeId === employeeId && r.date === today
    )

    if (!record) {
      // Create new record
      record = {
        id: `att${Date.now()}`,
        employeeId,
        date: today,
        lateMinutes: 0,
        overtimeMinutes: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      attendanceRecords.push(record)
    }

    if (type === 'checkIn') {
      record.checkIn = currentTime
    } else {
      record.checkOut = currentTime
    }
    
    record.updatedAt = new Date()
    return record
  },

  getAttendanceByDateRange: (startDate: string, endDate: string) =>
    attendanceRecords.filter(record => 
      record.date >= startDate && record.date <= endDate
    ),
}