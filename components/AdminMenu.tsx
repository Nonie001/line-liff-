'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  BarChart3, 
  Settings, 
  UserPlus, 
  FileText,
  ChevronRight,
  Clock,
  TrendingUp
} from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import { Employee, AttendanceStats, EmployeeAttendanceStats, ApiResponse } from '@/types'

interface AdminMenuProps {
  employee: Employee
  onNavigate: (page: string) => void
}

export default function AdminMenu({ employee, onNavigate }: AdminMenuProps) {
  const [stats, setStats] = useState<AttendanceStats | null>(null)
  const [totalEmployees, setTotalEmployees] = useState(0)

  useEffect(() => {
    loadQuickStats()
  }, [])

  const loadQuickStats = async () => {
    try {
      const [statsRes, empRes] = await Promise.all([
        fetch('/api/attendance/stats'),
        fetch('/api/employees')
      ])
      
      const statsResult: ApiResponse = await statsRes.json()
      const empResult: ApiResponse = await empRes.json()

      if (statsResult.success) setStats(statsResult.data.stats)
      if (empResult.success) setTotalEmployees(empResult.data.length)
    } catch (error) {
      console.error('Load quick stats error:', error)
    }
  }

  const menuItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      description: 'สถิติและรายงานสรุป',
      icon: BarChart3,
      color: 'bg-blue-500',
      stats: stats ? `${stats.onTime + stats.late}/${stats.totalEmployees} คนเข้างาน` : null
    },
    {
      id: 'employees',
      title: 'จัดการพนักงาน', 
      description: 'เพิ่ม แก้ไข ข้อมูลพนักงาน',
      icon: Users,
      color: 'bg-green-500',
      stats: `${totalEmployees} คน`
    },
    {
      id: 'attendance',
      title: 'ตรวจสอบการเข้างาน',
      description: 'ดูการเข้างานรายวัน',
      icon: Clock,
      color: 'bg-orange-500',
      stats: stats ? `${stats.late} คนมาสาย` : null
    },
    {
      id: 'reports', 
      title: 'รายงาน',
      description: 'Export ข้อมูลและรายงาน',
      icon: FileText,
      color: 'bg-purple-500',
      stats: 'Excel, PDF'
    },
    {
      id: 'settings',
      title: 'ตั้งค่า',
      description: 'เวลาทำงาน กฎระเบียบ',
      icon: Settings,
      color: 'bg-gray-500',
      stats: null
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">HR Admin Panel</h1>
              <p className="text-gray-600">{employee.name} • {employee.position}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">วันนี้</p>
            <p className="font-semibold text-gray-900">{formatDate(new Date())}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Quick Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <div className="ml-3">
                  <p className="text-sm text-gray-600">เข้างานแล้ว</p>
                  <p className="text-xl font-bold text-green-600">{stats.onTime + stats.late}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center">
                <Clock className="w-6 h-6 text-red-600" />
                <div className="ml-3">
                  <p className="text-sm text-gray-600">มาสาย</p>
                  <p className="text-xl font-bold text-red-600">{stats.late}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center">
                <Users className="w-6 h-6 text-blue-600" />
                <div className="ml-3">
                  <p className="text-sm text-gray-600">รวมพนักงาน</p>
                  <p className="text-xl font-bold text-blue-600">{stats.totalEmployees}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center">
                <BarChart3 className="w-6 h-6 text-purple-600" />
                <div className="ml-3">
                  <p className="text-sm text-gray-600">OT รวม</p>
                  <p className="text-xl font-bold text-purple-600">{stats.totalOvertimeHours}ชม.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Items */}
        <div className="space-y-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "w-full bg-white rounded-xl shadow-sm p-6 text-left",
                  "hover:shadow-md transition-all duration-200",
                  "transform hover:scale-[1.02] active:scale-[0.98]",
                  "border border-gray-100 hover:border-gray-200"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center",
                      item.color
                    )}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {item.stats && (
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{item.stats}</p>
                      </div>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">การดำเนินการเร่งด่วน</h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('add-employee')}
              className="flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-5 h-5" />
              <span>เพิ่มพนักงาน</span>
            </button>
            <button
              onClick={() => onNavigate('reports')}
              className="flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText className="w-5 h-5" />
              <span>Export รายงาน</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}