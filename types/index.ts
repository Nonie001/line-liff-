// Employee types
export interface Employee {
  id: string
  name: string
  phone: string
  position: string
  role: 'EMPLOYEE' | 'HR' | 'ADMIN'
  workStartTime: string // "09:00"
  workEndTime: string   // "18:00"
  isActive: boolean
  createdAt: Date
}

// LINE User binding
export interface LineUser {
  id: string
  lineUserId: string
  employeeId: string
  verified: boolean
  createdAt: Date
}

// Attendance record
export interface AttendanceRecord {
  id: string
  employeeId: string
  date: string // "2024-12-30"
  checkIn?: string // "09:15"
  checkOut?: string // "18:30"
  lateMinutes: number
  overtimeMinutes: number
  createdAt: Date
  updatedAt: Date
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// Employee with Line User info
export interface EmployeeWithLineUser extends Employee {
  lineUser?: LineUser
}

// Attendance with Employee info
export interface AttendanceWithEmployee extends AttendanceRecord {
  employee: Employee
}

// Statistics
export interface AttendanceStats {
  totalEmployees: number
  onTime: number
  late: number
  absent: number
  overtime: number
  totalOvertimeHours: number
}

export interface EmployeeAttendanceStats {
  employeeId: string
  employeeName: string
  lateCount: number
  averageLateMinutes: number
  totalOvertimeMinutes: number
}