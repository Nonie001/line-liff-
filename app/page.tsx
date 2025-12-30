'use client'

import { useState, useEffect } from 'react'
import liff from '@line/liff'
import PhoneVerification from '@/components/PhoneVerification'
import AttendanceMain from '@/components/AttendanceMain'
import AdminMenu from '@/components/AdminMenu'
import Toast from '@/components/Toast'
import { Employee, AttendanceRecord, ApiResponse } from '@/types'

export default function Home() {
  const [liffReady, setLiffReady] = useState(false)
  const [lineUserId, setLineUserId] = useState<string | null>(null)
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [todayAttendance, setTodayAttendance] = useState<AttendanceRecord>()
  const [canCheckIn, setCanCheckIn] = useState(false)
  const [canCheckOut, setCanCheckOut] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const [viewMode, setViewMode] = useState<'attendance' | 'admin'>('attendance')

  useEffect(() => {
    // Initialize LIFF
    liff
      .init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID || 'your-liff-id' })
      .then(() => {
        setLiffReady(true)
        if (liff.isLoggedIn()) {
          const profile = liff.getProfile()
          profile.then((profile) => {
            setLineUserId(profile.userId)
            checkUserRegistration(profile.userId)
          })
        } else {
          liff.login()
        }
      })
      .catch((err) => {
        console.error('LIFF initialization failed:', err)
        // For development, use mock data
        setLiffReady(true)
        setLineUserId('mock-user-id')
        checkUserRegistration('mock-user-id')
      })
  }, [])

  const checkUserRegistration = async (userId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/auth/verify?lineUserId=${userId}`)
      const result: ApiResponse = await response.json()

      if (result.success && result.data.isRegistered) {
        setEmployee(result.data.employee)
        loadAttendanceData(userId)
      }
    } catch (error) {
      console.error('Check registration error:', error)
      showToast('เกิดข้อผิดพลาดในการตรวจสอบข้อมูล', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const loadAttendanceData = async (userId: string) => {
    try {
      const response = await fetch(`/api/attendance?lineUserId=${userId}`)
      const result: ApiResponse = await response.json()

      if (result.success) {
        setTodayAttendance(result.data.todayAttendance)
        setCanCheckIn(result.data.canCheckIn)
        setCanCheckOut(result.data.canCheckOut)
      }
    } catch (error) {
      console.error('Load attendance error:', error)
    }
  }

  const handlePhoneVerification = async (phone: string) => {
    if (!lineUserId) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, lineUserId })
      })

      const result: ApiResponse = await response.json()

      if (result.success) {
        setEmployee(result.data.employee)
        showToast(result.message || 'ยืนยันตัวตนสำเร็จ', 'success')
        loadAttendanceData(lineUserId)
      } else {
        showToast(result.error || 'เกิดข้อผิดพลาด', 'error')
      }
    } catch (error) {
      console.error('Phone verification error:', error)
      showToast('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAttendance = async (type: 'checkIn' | 'checkOut') => {
    if (!lineUserId) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lineUserId, type })
      })

      const result: ApiResponse = await response.json()

      if (result.success) {
        setTodayAttendance(result.data.record)
        showToast(result.message || 'บันทึกเวลาสำเร็จ', 'success')
        loadAttendanceData(lineUserId)
      } else {
        showToast(result.error || 'เกิดข้อผิดพลาด', 'error')
      }
    } catch (error) {
      console.error('Attendance error:', error)
      showToast('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 5000)
  }

  const handleAdminNavigation = (page: string) => {
    // สำหรับ demo ให้แสดง toast ก่อน
    showToast(`เข้าหน้า ${page} - อยู่ในระหว่างการพัฒนา`, 'info')
    // ในอนาคตจะเป็น routing ไปหน้าจริง
  }

  const toggleViewMode = () => {
    setViewMode(viewMode === 'attendance' ? 'admin' : 'attendance')
  }

  if (!liffReady) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {!employee ? (
        <PhoneVerification
          onVerify={handlePhoneVerification}
          isLoading={isLoading}
        />
      ) : (
        <div className="min-h-screen">
          {employee.role === 'HR' || employee.role === 'ADMIN' ? (
            <div>
              {viewMode === 'attendance' ? (
                <div>
                  <AttendanceMain
                    employee={employee}
                    todayAttendance={todayAttendance}
                    canCheckIn={canCheckIn}
                    canCheckOut={canCheckOut}
                    onAttendance={handleAttendance}
                    isLoading={isLoading}
                  />
                  {/* ปุ่ม Admin Toggle */}
                  <div className="fixed bottom-6 right-6">
                    <button
                      onClick={toggleViewMode}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <AdminMenu
                    employee={employee}
                    onNavigate={handleAdminNavigation}
                  />
                  {/* ปุ่มกลับ */}
                  <div className="fixed bottom-6 right-6">
                    <button
                      onClick={toggleViewMode}
                      className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <AttendanceMain
              employee={employee}
              todayAttendance={todayAttendance}
              canCheckIn={canCheckIn}
              canCheckOut={canCheckOut}
              onAttendance={handleAttendance}
              isLoading={isLoading}
            />
          )}
        </div>
      )}
    </div>
  )
}
