const lessons = [
  {
    id: 1,
    icon: "💡",
    title: "บทเรียนที่ 1",
    description: "เรียนรู้ State โดยการเปิด/ปิดหลอดไฟ",
    href: "/light",
    btnClass: "btn-primary",
    textColor: "text-blue-600",
  },
  {
    id: 2,
    icon: "🔢",
    title: "บทเรียนที่ 2",
    description: "เรียนรู้การเพิ่มลดตัวเลขด้วย State",
    href: "/count",
    btnClass: "btn-success",
    textColor: "text-green-600",
  },
  {
    id: 3,
    icon: "📝",
    title: "บทเรียนที่ 3",
    description: "เรียนรู้การจัดการ Form Input ด้วย State",
    href: "/form",
    btnClass: "btn-warning",
    textColor: "text-amber-600",
  },
  {
    id: 4,
    icon: "📝",
    title: "บทเรียนที่ 4",
    description: "เรียนรู้การจัดการ แสดง/ซ่อน ข้อความ",
    href: "/could",
    btnClass: "btn-warning",
    textColor: "text-amber-600",
  },
  {
    id: 5,
    icon: "📝",
    title: "บทเรียนที่ 5",
    description: "เรียนรู้การจัดการ jikan",
    href: "/jikan",
    btnClass: "btn-warning",
    textColor: "text-amber-600",
  },
  {
    id: 6,
    icon: "📝",
    title: "บทเรียนที่ 6",
    description: "เรียนรู้การจัดการ Newsdata API",
    href: "/newsdata",
    btnClass: "btn-warning",
    textColor: "text-amber-600",
  },
  {
    id: 7,
    icon: "🎮",
    title: "บทเรียนที่ 7",
    description: "เรียนรู้ดึง API เกมลดราคา",
    href: "/gams",
    btnClass: "btn-error",
    textColor: "text-red-600",
  },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-12 px-4">
        <h1 className="text-5xl font-bold text-center mb-4">React State Lessons</h1>
        <p className="text-xl text-center opacity-90">เรียนรู้พื้นฐาน React State ผ่านตัวอย่างต่าง ๆ</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="card bg-white shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body">
                <h2 className={`card-title text-2xl ${lesson.textColor}`}>
                  {lesson.icon} {lesson.title}
                </h2>
                <p className="text-gray-600">{lesson.description}</p>
                <div className="card-actions justify-end">
                  <a href={lesson.href} className={`btn ${lesson.btnClass}`}>
                    เข้าสู่บทเรียน
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;