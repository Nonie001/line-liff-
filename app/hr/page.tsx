'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  UserPlus, 
  Calendar,
  BarChart3,
  Download
} from 'lucide-react'
import { cn, formatDate, formatTime } from '@/lib/utils'
import { Employee, AttendanceStats, EmployeeAttendanceStats, ApiResponse } from '@/types'

export default function HRAdminPanel() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [stats, setStats] = useState<AttendanceStats | null>(null)
  const [employeeStats, setEmployeeStats] = useState<EmployeeAttendanceStats[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [showAddEmployee, setShowAddEmployee] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadEmployees()
    loadStats()
  }, [selectedDate])

  const loadEmployees = async () => {
    try {
      const response = await fetch('/api/employees')
      const result: ApiResponse = await response.json()
      if (result.success) {
        setEmployees(result.data)
      }
    } catch (error) {
      console.error('Load employees error:', error)
    }
  }

  const loadStats = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/attendance/stats?date=${selectedDate}`)
      const result: ApiResponse = await response.json()
      if (result.success) {
        setStats(result.data.stats)
        setEmployeeStats(result.data.employeeStats)
      }
    } catch (error) {
      console.error('Load stats error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">HR Admin Panel</h1>
                <p className="text-gray-600">จัดการระบบเข้างานพนักงาน</p>
              </div>
              <button
                onClick={() => setShowAddEmployee(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <UserPlus className="w-5 h-5" />
                <span>เพิ่มพนักงาน</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Date Selector */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Calendar className="w-6 h-6 text-blue-600" />
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                    เลือกวันที่
                  </label>
                  <input
                    type="date"
                    id="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="mt-1 block border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">วันที่เลือก</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatDate(selectedDate)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <Users className="w-8 h-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">พนักงานทั้งหมด</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <TrendingUp className="w-8 h-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">เข้างานตรงเวลา</p>
                  <p className="text-2xl font-bold text-green-600">{stats.onTime}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <TrendingDown className="w-8 h-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">มาสาย</p>
                  <p className="text-2xl font-bold text-red-600">{stats.late}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <Clock className="w-8 h-8 text-gray-600" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">ขาดงาน</p>
                  <p className="text-2xl font-bold text-gray-600">{stats.absent}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <BarChart3 className="w-8 h-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">OT รวม</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalOvertimeHours} ชม.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Employee List */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">รายชื่อพนักงาน</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {employees.map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{employee.name}</p>
                      <p className="text-sm text-gray-600">{employee.position}</p>
                      <p className="text-xs text-gray-500">{employee.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">เวลาทำงาน</p>
                      <p className="font-medium text-gray-900">
                        {employee.workStartTime} - {employee.workEndTime}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Late Employees */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">พนักงานมาสาย/OT</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {employeeStats.length > 0 ? (
                  employeeStats.map((emp, index) => (
                    <div key={emp.employeeId} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{emp.employeeName}</p>
                        <div className="flex space-x-4 text-sm">
                          {emp.lateCount > 0 && (
                            <span className="text-red-600">
                              สาย {emp.averageLateMinutes} นาที
                            </span>
                          )}
                          {emp.totalOvertimeMinutes > 0 && (
                            <span className="text-blue-600">
                              OT {emp.totalOvertimeMinutes} นาที
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-gray-600">#{index + 1}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>ไม่มีข้อมูลมาสาย/OT วันนี้</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddEmployee && (
        <AddEmployeeModal
          onClose={() => setShowAddEmployee(false)}
          onSuccess={() => {
            setShowAddEmployee(false)
            loadEmployees()
          }}
        />
      )}
    </div>
  )
}

// Add Employee Modal Component
function AddEmployeeModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    position: '',
    workStartTime: '09:00',
    workEndTime: '18:00'
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result: ApiResponse = await response.json()

      if (result.success) {
        onSuccess()
      } else {
        setError(result.error || 'เกิดข้อผิดพลาด')
      }
    } catch (error) {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อ')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">เพิ่มพนักงานใหม่</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทร</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              placeholder="08xxxxxxxx"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({...formData, position: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เวลาเข้างาน</label>
              <input
                type="time"
                value={formData.workStartTime}
                onChange={(e) => setFormData({...formData, workStartTime: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เวลาออกงาน</label>
              <input
                type="time"
                value={formData.workEndTime}
                onChange={(e) => setFormData({...formData, workEndTime: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isLoading ? 'กำลังเพิ่ม...' : 'เพิ่มพนักงาน'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}