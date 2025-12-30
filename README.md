# LINE LIFF Attendance System 📱

ระบบเช็คเข้างานผ่าน LINE LIFF ที่ใช้เบอร์โทรในการยืนยันตัวตน

## ✨ Features

- **🔐 Phone Verification**: ใช้เบอร์โทรยืนยันตัวตนครั้งแรก
- **⚡ One-Click Attendance**: เข้า/ออกงานด้วยปุ่มเดียว  
- **📊 HR Dashboard**: สถิติและจัดการพนักงาน
- **🎨 Modern UI**: ดีไซน์สวย ใช้งานง่าย
- **📱 Mobile First**: เหมาะสำหรับมือถือ

## 🏗️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4  
- **LINE**: LIFF SDK
- **Database**: In-memory (สำหรับ Demo)

## 🚀 Quick Start

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd line-liff
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   ```bash
   # แก้ไขไฟล์ .env.local
   NEXT_PUBLIC_LIFF_ID=your-liff-id-here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - LIFF App: http://localhost:3000
   - HR Admin: http://localhost:3000/hr

## 📋 Usage Flow

### 👤 สำหรับพนักงาน (LIFF)

1. **ครั้งแรก**: เข้า LIFF → กรอกเบอร์โทร → ยืนยันตัวตน
2. **ทุกวัน**: เข้า LIFF → กดปุ่ม "เข้างาน" หรือ "ออกงาน"

### 👩‍💼 สำหรับ HR (Web Admin)

1. เข้า `/hr` สำหรับหน้า Admin Panel
2. เพิ่มพนักงานใหม่ด้วยข้อมูล: ชื่อ, เบอร์, ตำแหน่ง, เวลาทำงาน
3. ดูสถิติการเข้างาน: ตรงเวลา, มาสาย, OT

## 📁 Project Structure

```
app/
├── page.tsx              # LIFF Main Page
├── hr/page.tsx           # HR Admin Panel  
├── api/
│   ├── auth/verify/      # Phone verification API
│   ├── attendance/       # Attendance API
│   └── employees/        # Employee management API
├── globals.css
└── layout.tsx

components/
├── PhoneVerification.tsx # Phone input form
├── AttendanceMain.tsx    # Main attendance UI
└── Toast.tsx            # Toast notifications

lib/
├── db.ts                # In-memory database
└── utils.ts             # Helper functions

types/
└── index.ts             # TypeScript types
```

## 🔧 Configuration

### LINE LIFF Setup

1. สร้าง LINE Channel ใน LINE Developers Console
2. เพิ่ม LIFF App และได้ LIFF ID
3. ใส่ LIFF ID ใน `.env.local`

### Database

- ปัจจุบันใช้ in-memory database สำหรับ demo
- สำหรับ production แนะนำ PostgreSQL หรือ MongoDB

## 📊 Default Data

ระบบมาพร้อมพนักงานตัวอย่าง:

| ชื่อ | เบอร์โทร | ตำแหน่ง | เวลาทำงาน |
|------|----------|---------|------------|
| สมชาย ใจดี | 0812345678 | Developer | 09:00-18:00 |
| สมหญิง รักงาน | 0876543210 | Designer | 09:00-18:00 |

## 🎯 Production Deployment

1. **Database**: เปลี่ยนจาก in-memory เป็น real database
2. **Authentication**: เพิ่ม authentication สำหรับ HR Panel
3. **Environment**: ตั้งค่า production environment variables
4. **HTTPS**: ใช้ HTTPS สำหรับ LIFF

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes  
4. Push to branch
5. Create Pull Request

## 📝 License

MIT License

## 📞 Support

หากมีปัญหาหรือคำถาม กรุณา create issue ใน repository นี้

---

**Made with ❤️ for easy employee attendance tracking**
