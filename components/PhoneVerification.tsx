'use client'

import { useState } from 'react'
import { Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PhoneVerificationProps {
  onVerify: (phone: string) => void
  isLoading?: boolean
}

export default function PhoneVerification({ onVerify, isLoading }: PhoneVerificationProps) {
  const [phone, setPhone] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.trim()) {
      onVerify(phone.trim())
    }
  }

  const formatPhone = (value: string) => {
    // Remove non-digits
    const digits = value.replace(/\D/g, '')
    
    // Limit to 10 digits
    if (digits.length > 10) return phone
    
    setPhone(digits)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            ยืนยันตัวตนครั้งแรก
          </h1>
          <p className="text-gray-600">
            กรุณากรอกเบอร์โทรศัพท์เพื่อยืนยันตัวตน
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              เบอร์โทรศัพท์
            </label>
            <div className="relative">
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="08xxxxxxxx"
                className={cn(
                  "w-full px-4 py-3 border border-gray-300 rounded-lg",
                  "focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                  "text-lg font-mono tracking-wider",
                  "disabled:bg-gray-100 disabled:cursor-not-allowed"
                )}
                disabled={isLoading}
                maxLength={10}
                required
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <Phone className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            {phone && phone.length < 10 && (
              <p className="text-sm text-gray-500 mt-1">
                กรอกเบอร์โทรให้ครบ 10 หลัก
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || phone.length < 10}
            className={cn(
              "w-full py-3 px-4 rounded-lg font-medium transition-all duration-200",
              "bg-blue-600 hover:bg-blue-700 text-white",
              "disabled:bg-gray-300 disabled:cursor-not-allowed",
              "transform hover:scale-[1.02] active:scale-[0.98]"
            )}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                กำลังยืนยัน...
              </div>
            ) : (
              'ยืนยันตัวตน'
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            หากเบอร์โทรไม่อยู่ในระบบ กรุณาติดต่อ HR
          </p>
        </div>
      </div>
    </div>
  )
}