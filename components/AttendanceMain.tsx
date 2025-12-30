'use client'

import { Clock, LogIn, LogOut, User, Calendar } from 'lucide-react'
import { cn, formatTime, formatDate } from '@/lib/utils'
import { Employee, AttendanceRecord } from '@/types'

interface AttendanceMainProps {
  employee: Employee
  todayAttendance?: AttendanceRecord
  canCheckIn: boolean
  canCheckOut: boolean
  onAttendance: (type: 'checkIn' | 'checkOut') => void
  isLoading?: boolean
}

export default function AttendanceMain({ 
  employee, 
  todayAttendance, 
  canCheckIn, 
  canCheckOut, 
  onAttendance, 
  isLoading 
}: AttendanceMainProps) {
  const now = new Date()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{employee.name}</h1>
            <p className="text-gray-600">{employee.position}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Current Time */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-gray-600 mb-1">{formatDate(now)}</p>
          <p className="text-3xl font-bold text-gray-900">{formatTime(now)}</p>
          <p className="text-sm text-gray-500 mt-2">
            เวลาทำงาน: {employee.workStartTime} - {employee.workEndTime}
          </p>
        </div>

        {/* Today's Status */}
        {todayAttendance && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              สถานะวันนี้
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <LogIn className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-gray-600">เข้างาน</p>
                <p className="font-bold text-green-600">
                  {todayAttendance.checkIn || '-'}
                </p>
                {todayAttendance.lateMinutes > 0 && (
                  <p className="text-xs text-red-500">สาย {todayAttendance.lateMinutes} นาที</p>
                )}
              </div>
              <div className="text-center">
                <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <LogOut className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-sm text-gray-600">ออกงาน</p>
                <p className="font-bold text-red-600">
                  {todayAttendance.checkOut || '-'}
                </p>
                {todayAttendance.overtimeMinutes > 0 && (
                  <p className="text-xs text-blue-500">OT {todayAttendance.overtimeMinutes} นาที</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          {canCheckIn && (
            <button
              onClick={() => onAttendance('checkIn')}
              disabled={isLoading}
              className={cn(
                "w-full py-6 px-6 rounded-2xl font-bold text-xl transition-all duration-200",
                "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
                "text-white shadow-lg hover:shadow-xl",
                "transform hover:scale-[1.02] active:scale-[0.98]",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
                "flex items-center justify-center space-x-3"
              )}
            >
              {isLoading ? (
                <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <LogIn className="w-8 h-8" />
                  <span>เข้างาน</span>
                </>
              )}
            </button>
          )}

          {canCheckOut && (
            <button
              onClick={() => onAttendance('checkOut')}
              disabled={isLoading}
              className={cn(
                "w-full py-6 px-6 rounded-2xl font-bold text-xl transition-all duration-200",
                "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
                "text-white shadow-lg hover:shadow-xl",
                "transform hover:scale-[1.02] active:scale-[0.98]",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
                "flex items-center justify-center space-x-3"
              )}
            >
              {isLoading ? (
                <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <LogOut className="w-8 h-8" />
                  <span>ออกงาน</span>
                </>
              )}
            </button>
          )}

          {!canCheckIn && !canCheckOut && todayAttendance?.checkIn && todayAttendance?.checkOut && (
            <div className="bg-gray-100 rounded-2xl p-6 text-center">
              <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-gray-600 font-medium">เสร็จสิ้นการทำงานแล้ววันนี้</p>
              <p className="text-sm text-gray-500 mt-1">
                พบกันใหม่พรุ่งนี้ 👋
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}