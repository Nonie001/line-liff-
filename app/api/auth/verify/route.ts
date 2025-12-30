import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ApiResponse } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const { phone, lineUserId } = await request.json()

    if (!phone || !lineUserId) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Phone and LINE User ID are required'
      }, { status: 400 })
    }

    // Check if line user already exists
    const existingLineUser = db.findLineUserByUserId(lineUserId)
    if (existingLineUser) {
      const employee = db.findEmployeeById(existingLineUser.employeeId)
      return NextResponse.json<ApiResponse>({
        success: true,
        data: { employee, lineUser: existingLineUser, alreadyRegistered: true }
      })
    }

    // Find employee by phone
    const employee = db.findEmployeeByPhone(phone)
    if (!employee) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'ไม่พบเบอร์โทรศัพท์ในระบบ กรุณาติดต่อ HR'
      }, { status: 404 })
    }

    // Create line user binding
    const lineUser = db.createLineUser(lineUserId, employee.id)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { employee, lineUser },
      message: `ยืนยันสำเร็จ ยินดีต้อนรับ คุณ${employee.name}`
    })

  } catch (error) {
    console.error('Auth verify error:', error)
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

    const lineUser = db.findLineUserByUserId(lineUserId)
    if (!lineUser) {
      return NextResponse.json<ApiResponse>({
        success: false,
        data: { isRegistered: false }
      })
    }

    const employee = db.findEmployeeById(lineUser.employeeId)
    return NextResponse.json<ApiResponse>({
      success: true,
      data: { employee, lineUser, isRegistered: true }
    })

  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'เกิดข้อผิดพลาดในระบบ'
    }, { status: 500 })
  }
}