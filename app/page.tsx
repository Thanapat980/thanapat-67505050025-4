"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pass: password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Invalid email or password");
        setLoading(false);
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card Container */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50">
          {/* Animated Background Gradient */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-blue-100/50 -z-10"></div>

          {/* Header */}
          <div className="text-center mb-8 animate-fadeInUp">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-3xl">🔐</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600 font-medium">เข้าสู่ระบบของคุณ</p>
          </div>

          {/* Error Message with Animation */}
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

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">📧 Email</span>
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="input input-bordered input-lg border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-gray-800">🔑 Password</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered input-lg border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg w-full mt-8 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 border-none text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? (
                <span className="loading loading-spinner loading-md"></span>
              ) : (
                <>🚀 เข้าสู่ระบบ</>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider my-6 text-gray-400">หรือ</div>

          {/* Register Link */}
          <div className="text-center space-y-4">
            <p className="text-gray-700 font-medium">ยังไม่มีบัญชี?</p>
            <Link
              href="/register"
              className="btn btn-outline btn-lg w-full border-2 border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-500 rounded-xl font-bold transition-all"
            >
              ✨ สมัครสมาชิก
            </Link>
          </div>

          {/* Decorative Line */}
          <div className="mt-8 h-1 w-24 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full mx-auto"></div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-8 font-medium">
          © 2024 My App. All rights reserved.
        </p>
      </div>
    </div>
  );
}