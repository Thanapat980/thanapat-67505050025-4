"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface User {
  id: number;
  email: string;
  name: string | null;
  nickName: string | null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/");
      return;
    }
    setUser(JSON.parse(userData));
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-purple-500"></span>
          <p className="mt-4 text-gray-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-5 right-5 w-72 h-72 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-5 left-5 w-96 h-96 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-10 blur-3xl"></div>

      {/* Navbar */}
      <div className="navbar bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 mb-8 relative z-10">
        <div className="flex-1">
          <Link
            href="/dashboard"
            className="btn btn-ghost text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent hover:bg-opacity-80"
          >
            🚀 My App
          </Link>
        </div>
        <div className="flex-none gap-2">
          <button
            onClick={handleLogout}
            className="btn btn-error bg-gradient-to-r from-pink-400 to-red-400 hover:from-pink-500 hover:to-red-500 border-none text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            🚪 ออกจากระบบ
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Welcome Card */}
        <div className="card bg-white/70 backdrop-blur-sm shadow-2xl border border-white/50 rounded-3xl overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-blue-100/50"></div>

          <div className="card-body relative z-10 p-8">
            {/* Header */}
            <div className="text-center mb-8 animate-fadeInUp">
              <div className="inline-block mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-5xl">👋</span>
                </div>
              </div>
              <h2 className="card-title text-4xl justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">
                ยินดีต้อนรับ!
              </h2>
              <p className="text-gray-600 font-medium">คุณเข้าสู่ระบบสำเร็จแล้ว</p>
            </div>

            {/* Success Alert */}
            <div className="alert alert-success rounded-2xl border-2 border-green-200 bg-green-50/50 mb-8 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current flex-shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-green-800 font-semibold">การเข้าสู่ระบบสำเร็จ! ยินดีต้อนรับเข้าสู่ My App</span>
            </div>

            {/* User Info Section */}
            {user && (
              <div className="space-y-4">
                <div className="divider text-gray-400 mb-6">ข้อมูลผู้ใช้งาน</div>

                {/* Email */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-800">📧 Email</span>
                  </label>
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-xl border-2 border-purple-200 shadow-md">
                    <p className="text-gray-800 font-semibold">{user.email}</p>
                  </div>
                </div>

                {/* Name */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-800">👤 ชื่อจริง</span>
                  </label>
                  <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-xl border-2 border-pink-200 shadow-md">
                    <p className="text-gray-800 font-semibold">{user.name || "ยังไม่ได้ตั้งค่า"}</p>
                  </div>
                </div>

                {/* Nickname */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-800">😊 ชื่อเล่น</span>
                  </label>
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-xl border-2 border-blue-200 shadow-md">
                    <p className="text-gray-800 font-semibold">{user.nickName || "ยังไม่ได้ตั้งค่า"}</p>
                  </div>
                </div>

                {/* User ID */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-bold text-gray-800">🆔 ID</span>
                  </label>
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-xl border-2 border-green-200 shadow-md">
                    <p className="text-gray-800 font-mono font-semibold">#{user.id}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 mt-10">
              <button className="btn btn-outline btn-lg flex-1 border-2 border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-500 rounded-xl font-bold transition-all">
                ⚙️ แก้ไขโปรไฟล์
              </button>
              <button className="btn btn-outline btn-lg flex-1 border-2 border-pink-300 text-pink-600 hover:bg-pink-50 hover:border-pink-500 rounded-xl font-bold transition-all">
                🔐 เปลี่ยนรหัสผ่าน
              </button>
            </div>

            {/* Decorative Line */}
            <div className="mt-8 h-1 w-32 bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full mx-auto"></div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 font-semibold mb-2">ขอบคุณที่ใช้บริการของเรา</p>
          <p className="text-gray-500 text-sm">© 2024 My App. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
