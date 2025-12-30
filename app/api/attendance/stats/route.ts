import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ApiResponse, AttendanceStats, EmployeeAttendanceStats } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]
    
    const employees = db.getAllEmployees()
    const attendanceRecords = db.getAttendanceByDateRange(date, date)
    
    let onTime = 0
    let late = 0
    let overtime = 0
    let totalOvertimeMinutes = 0
    
    const employeeStats: EmployeeAttendanceStats[] = []
    
    employees.forEach(employee => {
      const record = attendanceRecords.find(r => r.employeeId === employee.id)
      
      if (record?.checkIn) {
        if (record.lateMinutes > 0) {
          late++
        } else {
          onTime++
        }
        
        if (record.overtimeMinutes > 0) {
          overtime++
          totalOvertimeMinutes += record.overtimeMinutes
        }
        
        employeeStats.push({
          employeeId: employee.id,
          employeeName: employee.name,
          lateCount: record.lateMinutes > 0 ? 1 : 0,
          averageLateMinutes: record.lateMinutes,
          totalOvertimeMinutes: record.overtimeMinutes
        })
      }
    })
    
    const stats: AttendanceStats = {
      totalEmployees: employees.length,
      onTime,
      late,
      absent: employees.length - onTime - late,
      overtime,
      totalOvertimeHours: Math.round(totalOvertimeMinutes / 60 * 100) / 100
    }
    
    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        stats,
        employeeStats: employeeStats.filter(emp => emp.lateCount > 0 || emp.totalOvertimeMinutes > 0)
      }
    })

  } catch (error) {
    console.error('Stats error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}