import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ApiResponse } from '@/types'
import { calculateMinutes, calculateOvertimeMinutes } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const { lineUserId, type } = await request.json()

    if (!lineUserId || !type || !['checkIn', 'checkOut'].includes(type)) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Invalid parameters'
      }, { status: 400 })
    }

    // Find line user
    const lineUser = db.findLineUserByUserId(lineUserId)
    if (!lineUser) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'ไม่พบผู้ใช้ในระบบ'
      }, { status: 404 })
    }

    // Get employee info
    const employee = db.findEmployeeById(lineUser.employeeId)
    if (!employee) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'ไม่พบข้อมูลพนักงาน'
      }, { status: 404 })
    }

    // Check existing attendance today
    const todayAttendance = db.getTodayAttendance(employee.id)

    // Validate check-in/check-out logic
    if (type === 'checkIn' && todayAttendance?.checkIn) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'คุณได้เข้างานแล้ววันนี้'
      }, { status: 400 })
    }

    if (type === 'checkOut' && !todayAttendance?.checkIn) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'คุณยังไม่ได้เข้างานวันนี้'
      }, { status: 400 })
    }

    if (type === 'checkOut' && todayAttendance?.checkOut) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'คุณได้ออกงานแล้ววันนี้'
      }, { status: 400 })
    }

    // Create or update attendance
    const record = db.createOrUpdateAttendance(employee.id, type)

    // Calculate late minutes and overtime
    if (type === 'checkIn' && record.checkIn) {
      record.lateMinutes = calculateMinutes(record.checkIn, employee.workStartTime)
    }
    
    if (type === 'checkOut' && record.checkOut) {
      record.overtimeMinutes = calculateOvertimeMinutes(record.checkOut, employee.workEndTime)
    }

    const message = type === 'checkIn' 
      ? `เข้างานสำเร็จ เวลา ${record.checkIn}${record.lateMinutes > 0 ? ` (สาย ${record.lateMinutes} นาที)` : ''}`
      : `ออกงานสำเร็จ เวลา ${record.checkOut}${record.overtimeMinutes > 0 ? ` (OT ${record.overtimeMinutes} นาที)` : ''}`

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { record, employee },
      message
    })

  } catch (error) {
    console.error('Attendance error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lineUserId = searchParams.get('lineUserId')

    if (!lineUserId) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'LINE User ID is required'
      }, { status: 400 })
    }

    // Find line user and employee
    const lineUser = db.findLineUserByUserId(lineUserId)
    if (!lineUser) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'ไม่พบผู้ใช้ในระบบ'
      }, { status: 404 })
    }

    const employee = db.findEmployeeById(lineUser.employeeId)
    const todayAttendance = db.getTodayAttendance(lineUser.employeeId)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        employee,
        todayAttendance,
        canCheckIn: !todayAttendance?.checkIn,
        canCheckOut: !!todayAttendance?.checkIn && !todayAttendance?.checkOut
      }
    })

  } catch (error) {
    console.error('Get attendance error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}