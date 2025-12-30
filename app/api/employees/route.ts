import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ApiResponse } from '@/types'

export async function GET() {
  try {
    const employees = db.getAllEmployees()
    
    return NextResponse.json<ApiResponse>({
      success: true,
      data: employees
    })

  } catch (error) {
    console.error('Get employees error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, phone, position, workStartTime, workEndTime, role } = await request.json()

    if (!name || !phone || !position || !workStartTime || !workEndTime) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'กรุณากรอกข้อมูลให้ครบถ้วน'
      }, { status: 400 })
    }

    // Check if phone already exists
    const existingEmployee = db.findEmployeeByPhone(phone)
    if (existingEmployee) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'เบอร์โทรศัพท์นี้มีอยู่ในระบบแล้ว'
      }, { status: 400 })
    }

    const newEmployee = db.createEmployee({
      name,
      phone,
      position,
      workStartTime,
      workEndTime,
      role: role || 'EMPLOYEE',
      isActive: true
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: newEmployee,
      message: 'เพิ่มพนักงานสำเร็จ'
    })

  } catch (error) {
    console.error('Create employee error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}