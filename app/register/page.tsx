"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [nickName, setNickName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          pass: password,
          name: name || null,
          nickName: nickName || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registration failed");
        setLoading(false);
        return;
      }

      setSuccess("Account created successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-15 blur-3xl -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-br from-pink-200 to-blue-200 rounded-full opacity-15 blur-3xl translate-y-1/2"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50">
          {/* Animated Background */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-100/50 via-pink-100/50 to-blue-100/50 -z-10"></div>

          {/* Header */}
          <div className="text-center mb-8 animate-fadeInUp">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-3xl">✨</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">
              สมัครสมาชิก
            </h1>
            <p className="text-gray-600 font-medium">สร้างบัญชีใหม่ของคุณ</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="alert alert-error shadow-lg mb-4 rounded-xl border-2 border-red-200 bg-red-50/50">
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
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-red-800 font-medium">{error}</span>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="alert alert-success shadow-lg mb-4 rounded-xl border-2 border-green-200 bg-green-50/50">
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
              <span className="text-green-800 font-medium">{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Email Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">📧 Email</span>
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="input input-bordered input-md border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Name Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">👤 ชื่อจริง</span>
              </label>
              <input
                type="text"
                placeholder="John"
                className="input input-bordered input-md border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Nickname Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">😊 ชื่อเล่น</span>
              </label>
              <input
                type="text"
                placeholder="Johnny"
                className="input input-bordered input-md border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={nickName}
                onChange={(e) => setNickName(e.target.value)}
              />
            </div>

            {/* Password Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">🔑 รหัสผ่าน</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered input-md border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Confirm Password Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">✓ ยืนยันรหัสผ่าน</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered input-md border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg w-full mt-8 bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 border-none text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? (
                <span className="loading loading-spinner loading-md"></span>
              ) : (
                <>🚀 สมัครสมาชิก</>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider my-6 text-gray-400">หรือ</div>

          {/* Login Link */}
          <div className="text-center space-y-4">
            <p className="text-gray-700 font-medium">มีบัญชีอยู่แล้ว?</p>
            <Link
              href="/"
              className="btn btn-outline btn-lg w-full border-2 border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-500 rounded-xl font-bold transition-all"
            >
              🔓 เข้าสู่ระบบ
            </Link>
          </div>

          {/* Decorative Line */}
          <div className="mt-8 h-1 w-24 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mx-auto"></div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-8 font-medium">
          © 2024 My App. All rights reserved.
        </p>
      </div>
    </div>
  );
}
