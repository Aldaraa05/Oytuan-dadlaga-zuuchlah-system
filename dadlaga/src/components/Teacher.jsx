import { useState } from "react";

const stats = [
  { label: "Оюутан", value: 24, icon: "👥" },
  { label: "Батлах хүлээгдэж байна", value: 4, icon: "📋", highlight: true },
  { label: "Хянах тайлан", value: 7, icon: "📄" },
  { label: "Дадлага дуусан", value: 18, icon: "✅" },
];

const pendingApprovals = [
  {
    name: "Болд Отгонбаяр",
    school: "ХШУИС, Програм хангамж",
    date: "2023.11.20",
  },
  {
    name: "Сараа Дорж",
    school: "ХШУИС, Мэдээллийн систем",
    date: "2023.11.21",
  },
];

const recentReports = [
  {
    name: "Н.Бат-Эрдэнэ",
    report: "Долоо хоногийн тайлан #5",
    status: "шинэ",
    color: "#e65100",
    bg: "#fff3e0",
  },
  {
    name: "Г.Ану",
    report: "Төгсөлтийн тайлан",
    status: "хянасан",
    color: "#2e7d32",
    bg: "#e8f5e9",
  },
];

const progressData = [
  {
    name: "М.Энхжин",
    progress: 75,
    status: "идэвхтэй",
    color: "#3b5bdb",
    statusColor: "#3b5bdb",
    statusBg: "#e8eeff",
  },
  {
    name: "Л.Халиун",
    progress: 100,
    status: "дуусан",
    color: "#2e7d32",
    statusColor: "#2e7d32",
    statusBg: "#e8f5e9",
  },
  {
    name: "Ж.Оргил",
    progress: 15,
    status: "хинасрах",
    color: "#e53e3e",
    statusColor: "#e53e3e",
    statusBg: "#fde8e8",
  },
];

const navItems = [
  { icon: "⊞", label: "Нүүр", active: true },
  { icon: "📋", label: "Дадлага батлах" },
  { icon: "📄", label: "Тайлан хянах" },
  { icon: "📊", label: "Нэгтгэсэн тайлан" },
  { icon: "🔔", label: "Мэдэгдэл" },
  { icon: "⚙️", label: "Тохиргоо" },
];

export default function TeacherDashboard() {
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
          width: 192,
          background: "#fff",
          borderRight: "1px solid #e8ecf4",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "24px 0",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 12,
            overflow: "hidden",
            marginBottom: 10,
            background: "#e8ecf4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
          }}
        >
          👨‍🏫
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 13,
            textAlign: "center",
            marginBottom: 2,
          }}
        >
          Доктор Батбаяр
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#8a94a8",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          ХШУИС, Мэдүүгий технологи
        </div>
        <div
          style={{
            background: "#f0f3ff",
            color: "#3b5bdb",
            fontSize: 10,
            fontWeight: 700,
            borderRadius: 6,
            padding: "3px 10px",
            marginBottom: 24,
            border: "1px solid #3b5bdb",
          }}
        >
          ДАДЛАГА УДИРДАГЧ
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
                  activeNav === item.label ? "#f0f3ff" : "transparent",
                borderLeft:
                  activeNav === item.label
                    ? "3px solid #3b5bdb"
                    : "3px solid transparent",
                color: activeNav === item.label ? "#3b5bdb" : "#4a5568",
                fontWeight: activeNav === item.label ? 700 : 400,
                fontSize: 13,
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "28px 36px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🎓</span>
            <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: 1 }}>
              ДАДЛАГА ЗУУЧЛАЛЫН СИСТЕМ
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
                2
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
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
                ДБ
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>
                  Доктор Батбаяр
                </div>
                <div style={{ fontSize: 10, color: "#8a94a8" }}>
                  Систем хандалт
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            marginBottom: 28,
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "20px",
                boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 10,
                }}
              >
                <div style={{ fontSize: 11, color: "#8a94a8" }}>{s.label}</div>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
              </div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: s.highlight ? "#e65100" : "#1a2340",
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* Pending approvals */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: "22px",
            marginBottom: 24,
            boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
            БАТЛАХ ХҮЛЭЭГДЭЖ БУЙ ХҮСЭЛТҮҮД
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 2fr 1fr 1fr",
              gap: 8,
              fontSize: 11,
              color: "#8a94a8",
              paddingBottom: 10,
              borderBottom: "1px solid #f0f3ff",
              marginBottom: 6,
            }}
          >
            <span>ОЮУТНЫ НЭР</span>
            <span>СУРГУУЛЬ / САЛБАР</span>
            <span>ОГНОО</span>
            <span>ҮЙЛДЭЛ</span>
          </div>
          {pendingApprovals.map((app) => (
            <div
              key={app.name}
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 2fr 1fr 1fr",
                gap: 8,
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid #f8f9fc",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    background: "#e8ecf4",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                  }}
                >
                  👤
                </div>
                <span style={{ fontWeight: 600, fontSize: 13 }}>
                  {app.name}
                </span>
              </div>
              <span style={{ fontSize: 12, color: "#4a5568" }}>
                {app.school}
              </span>
              <span style={{ fontSize: 12, color: "#8a94a8" }}>{app.date}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  style={{
                    background: "none",
                    border: "1px solid #3b5bdb",
                    color: "#3b5bdb",
                    borderRadius: 6,
                    padding: "5px 10px",
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  ЗӨВШӨӨРӨХ
                </button>
                <button
                  style={{
                    background: "none",
                    border: "1px solid #e8ecf4",
                    color: "#8a94a8",
                    borderRadius: 6,
                    padding: "5px 10px",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  ТАТГАЛЗАХ
                </button>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "#3b5bdb",
                    fontSize: 11,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  ХАРАХ
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom two columns */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
        >
          {/* Recent reports */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "22px",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
              СҮҮЛИЙН ТАЙЛАНГУУД
            </div>
            {recentReports.map((r) => (
              <div
                key={r.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #f8f9fc",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: "#e8ecf4",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                    }}
                  >
                    👤
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {r.name}
                    </div>
                    <div style={{ fontSize: 11, color: "#8a94a8" }}>
                      {r.report}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      background: r.bg,
                      color: r.color,
                      fontSize: 10,
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontWeight: 700,
                    }}
                  >
                    {r.status.toUpperCase()}
                  </span>
                  <span
                    style={{
                      color: "#3b5bdb",
                      fontSize: 18,
                      cursor: "pointer",
                    }}
                  >
                    👁
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "22px",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
              ЯВЦЫН ХУРАНЦУЙ
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 2fr auto auto",
                fontSize: 11,
                color: "#8a94a8",
                marginBottom: 10,
                gap: 8,
              }}
            >
              <span>ОЮУТАН</span>
              <span>ЯВЦ</span>
              <span style={{ textAlign: "right" }}></span>
              <span>ТӨЛӨВ</span>
            </div>
            {progressData.map((p) => (
              <div
                key={p.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.5fr 2fr auto auto",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</span>
                <div>
                  <div
                    style={{
                      background: "#e8ecf4",
                      borderRadius: 4,
                      height: 7,
                    }}
                  >
                    <div
                      style={{
                        background: p.color,
                        height: 7,
                        borderRadius: 4,
                        width: `${p.progress}%`,
                      }}
                    />
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: p.color }}>
                  {p.progress}%
                </span>
                <span
                  style={{
                    background: p.statusBg,
                    color: p.statusColor,
                    fontSize: 10,
                    padding: "3px 8px",
                    borderRadius: 6,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Download report */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: "16px 22px",
            marginTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#e65100",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            <span>⬇️</span> ТАЙЛАН ТАТАХ
          </div>
          <span style={{ color: "#8a94a8" }}>▾</span>
        </div>
      </main>
    </div>
  );
}
