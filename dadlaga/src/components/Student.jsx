import { useState } from "react";

const stats = [
  { label: "НИЙТ ЗАР", value: 12, icon: "🔄", color: "#e65100" },
  { label: "ИЛГЭЭСЭН", value: 3, icon: "➤", color: "#e65100" },
  { label: "ХҮЛЭЭГДЭЖ БУЙ", value: 2, icon: "📋", color: "#1a2340" },
  { label: "БАТЛАГДСАН", value: 1, icon: "✅", color: "#2e7d32" },
];

const recentJobs = [
  {
    company: "Монгол Телеком ХК",
    role: "Програм хангамжийн дадлага",
    deadline: "2025.04.15",
    tags: ["Мэдээллийн технологи", "Улаанбаатар", "3 сар"],
    icon: "🏢",
  },
  {
    company: "Хаан Банк",
    role: "Систем администраторын дадлага",
    deadline: "2025.04.20",
    tags: ["Мэдээллийн технологи", "Улаанбаатар", "2 сар"],
    icon: "🏦",
  },
];

const myApplications = [
  {
    company: "Мобиком Корпораци",
    date: "2024.12.10",
    status: "хүлээгдэж байна",
    color: "#e65100",
    bg: "#fff3e0",
  },
  {
    company: "Оюу Толгой ХХК",
    date: "2024.12.05",
    status: "батлагдсан",
    color: "#2e7d32",
    bg: "#e8f5e9",
  },
  {
    company: "MCS Групп",
    date: "2024.11.28",
    status: "татгалзсан",
    color: "#8a94a8",
    bg: "#f5f5f5",
  },
];

const navItems = [
  { icon: "🏠", label: "Нүүр", active: true },
  { icon: "📋", label: "Дадлагын зар" },
  { icon: "📄", label: "Миний хүсэлтүүд" },
  { icon: "📈", label: "Явцын тайлан" },
  { icon: "🔔", label: "Мэдэгдэл" },
  { icon: "👤", label: "Профайл" },
];

export default function StudentDashboard() {
  const [activeNav, setActiveNav] = useState("Нүүр");

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', sans-serif",
        background: "#f4f6fb",
        color: "#1a2340",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: 178,
          background: "#1a2340",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "28px 0",
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            background: "#3b5bdb",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 800,
            fontSize: 18,
            marginBottom: 10,
          }}
        >
          БО
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 13,
            color: "#fff",
            textAlign: "center",
          }}
        >
          Болд Отгонбаяр
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#8a94c8",
            marginBottom: 4,
            textAlign: "center",
          }}
        >
          Мэдээллийн технологи
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#8a94c8",
            marginBottom: 28,
            textAlign: "center",
          }}
        >
          3-р курс
        </div>
        <nav style={{ width: "100%" }}>
          {navItems.map((item) => (
            <div
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "11px 22px",
                cursor: "pointer",
                background:
                  activeNav === item.label
                    ? "rgba(59,91,219,0.18)"
                    : "transparent",
                borderLeft:
                  activeNav === item.label
                    ? "3px solid #3b5bdb"
                    : "3px solid transparent",
                color: activeNav === item.label ? "#7da0fa" : "#8a94c8",
                fontWeight: activeNav === item.label ? 700 : 400,
                fontSize: 13,
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>
        <div
          style={{
            marginTop: "auto",
            fontSize: 11,
            color: "#8a94c8",
            padding: "14px",
          }}
        >
          v1.0.0
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "0" }}>
        {/* Hero banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #1a2340 60%, #2d3a6b)",
            color: "#fff",
            padding: "36px 40px 30px",
            marginBottom: 28,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: 60,
              top: 20,
              opacity: 0.13,
              fontSize: 90,
            }}
          >
            👤
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🎓</span>
              <span style={{ fontWeight: 800, fontSize: 16, letterSpacing: 1 }}>
                ДАДЛАГА ЗУУЧЛАЛЫН НЭГДСЭН МЭДЭЭЛЛИЙН СИСТЕМ
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ position: "relative" }}>
                <span style={{ fontSize: 22, cursor: "pointer" }}>🔔</span>
                <span
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -6,
                    background: "#e65100",
                    color: "#fff",
                    borderRadius: "50%",
                    fontSize: 10,
                    width: 16,
                    height: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  3
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    background: "#3b5bdb",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  БО
                </div>
                <span style={{ fontWeight: 600, fontSize: 13 }}>Болд</span>
                <span>▾</span>
              </div>
            </div>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 10 }}>
            Сайн байна уу, Болд
          </h1>
          <p style={{ fontSize: 14, color: "#c8d0e8" }}>
            Танд 2 шинэ мэдэгдэл байна. Дадлагын хугацаа эхлэхэд{" "}
            <span style={{ color: "#e65100", fontWeight: 700 }}>14 хоног</span>{" "}
            үлдлээ.
          </p>
        </div>

        <div style={{ padding: "0 32px 32px" }}>
          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              marginBottom: 28,
            }}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "18px 20px",
                  boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
                  borderLeft:
                    i === 1
                      ? "4px solid #e65100"
                      : i === 3
                      ? "4px solid #2e7d32"
                      : "4px solid transparent",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                <div
                  style={{ fontSize: 11, color: "#8a94a8", marginBottom: 4 }}
                >
                  {s.label}
                </div>
                <div style={{ fontSize: 30, fontWeight: 800, color: s.color }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Two columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 24,
            }}
          >
            {/* Recent jobs */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 14 }}>
                  СҮҮЛИЙН ДАДЛАГЫН ЗАРУУД
                </span>
                <span
                  style={{ color: "#3b5bdb", fontSize: 12, cursor: "pointer" }}
                >
                  Бүгдийг үзэх
                </span>
              </div>
              {recentJobs.map((job) => (
                <div
                  key={job.company}
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: "18px 20px",
                    marginBottom: 14,
                    boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 8,
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          background: "#f0f3ff",
                          borderRadius: 8,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 18,
                        }}
                      >
                        {job.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>
                          {job.company}
                        </div>
                        <div style={{ fontSize: 12, color: "#8a94a8" }}>
                          {job.role}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, color: "#8a94a8" }}>
                        ХУГАЦАА
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#e65100",
                          fontWeight: 700,
                        }}
                      >
                        {job.deadline}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "#f0f3ff",
                          color: "#3b5bdb",
                          fontSize: 10,
                          padding: "3px 8px",
                          borderRadius: 4,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    style={{
                      width: "100%",
                      background: "none",
                      border: "2px solid #1a2340",
                      color: "#1a2340",
                      borderRadius: 8,
                      padding: "10px",
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: "pointer",
                    }}
                  >
                    ХҮСЭЛТ ИЛГЭЭХ
                  </button>
                </div>
              ))}
            </div>

            {/* Right column */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                МИНИЙ ХҮСЭЛТҮҮД
              </div>
              <div
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "16px",
                  marginBottom: 16,
                  boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
                }}
              >
                {myApplications.map((app, i) => (
                  <div
                    key={app.company}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom:
                        i < myApplications.length - 1
                          ? "1px solid #f0f3ff"
                          : "none",
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          background: "#f0f3ff",
                          borderRadius: 6,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                        }}
                      >
                        🏢
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>
                          {app.company}
                        </div>
                        <div style={{ fontSize: 11, color: "#8a94a8" }}>
                          {app.date}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        background: app.bg,
                        color: app.color,
                        fontSize: 10,
                        padding: "3px 8px",
                        borderRadius: 6,
                        fontWeight: 700,
                      }}
                    >
                      {app.status.toUpperCase()}
                    </span>
                  </div>
                ))}
                <div style={{ textAlign: "center", marginTop: 12 }}>
                  <span
                    style={{
                      color: "#3b5bdb",
                      fontSize: 12,
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    БҮХ ХҮСЭЛТИЙГ ХАРАХ
                  </span>
                </div>
              </div>

              {/* Reminder */}
              <div
                style={{
                  background: "#fff8f3",
                  border: "1px solid #ffd5b5",
                  borderRadius: 12,
                  padding: "16px",
                }}
              >
                <div
                  style={{ display: "flex", gap: 8, alignItems: "flex-start" }}
                >
                  <span style={{ fontSize: 18, color: "#e65100" }}>ℹ️</span>
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        marginBottom: 6,
                        color: "#e65100",
                      }}
                    >
                      САНАМЖ
                    </div>
                    <p
                      style={{
                        fontSize: 12,
                        color: "#4a5568",
                        lineHeight: 1.6,
                      }}
                    >
                      Дадлагын тайланг хугацаанаас нь өмнө илгээнэ үү.
                      <br />
                      Тайлан илгээх сүүлийн хугацаа:{" "}
                      <strong style={{ color: "#e65100" }}>2025.06.30</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
