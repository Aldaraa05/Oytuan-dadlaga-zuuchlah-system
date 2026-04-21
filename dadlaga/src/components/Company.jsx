import { useState } from "react";

const stats = [
  { label: "НИЙТЭЛСЭН ЗАР", value: 3 },
  { label: "НИЙТ ХҮСЭЛТ", value: 18 },
  { label: "ИДЭВХТЭЙ ДАДЛАГА", value: 5 },
  { label: "ХҮЛЭЭГДЭЖ БУЙ", value: 2 },
];

const applications = [
  {
    name: "Болд Отгонбаяр",
    dept: "Мэдээлэл технологи",
    date: "2025.03.10",
    status: "хүлээгдэж байна",
    approved: false,
  },
  {
    name: "Сараа Дорж",
    dept: "ЗЭМС",
    date: "2025.03.09",
    status: "хүлээгдэж байна",
    approved: false,
  },
  {
    name: "Тэмүүлэн Б",
    dept: "Мэдээлэл технологи",
    date: "2025.03.08",
    status: "батлагдсан",
    approved: true,
  },
];

const myJobs = [
  {
    title: "Сүлжээний инженер",
    dept: "Мэдээлэл технологи",
    duration: "3 сар",
    daysAgo: "7 хоног үлдсэн",
    current: 18,
    total: 20,
    urgent: true,
  },
  {
    title: "График Дизайнер",
    dept: "Маркетинг",
    duration: "2 сар",
    daysAgo: "14 хоног үлдсэн",
    current: 5,
    total: 10,
    urgent: false,
  },
];

const navItems = [
  { icon: "🏠", label: "Нүүр", active: true },
  { icon: "📋", label: "Зар нийтлэх" },
  { icon: "📥", label: "Ирсэн хүсэлтүүд" },
  { icon: "👥", label: "Дадлагажичид" },
  { icon: "📊", label: "Тайлан" },
];

export default function CompanyDashboard() {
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
          width: 180,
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
            background: "#e8ecf4",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 10,
            fontSize: 24,
          }}
        >
          🏢
        </div>
        <div style={{ fontWeight: 700, fontSize: 13, textAlign: "center" }}>
          МОНГОЛ ТЕЛЕКОМ ХК
        </div>
        <div style={{ fontSize: 11, color: "#8a94a8", marginBottom: 28 }}>
          hr@mobicom.mn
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
                fontWeight: activeNav === item.label ? 600 : 400,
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
            padding: "11px 22px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            color: "#8a94a8",
            width: "100%",
          }}
        >
          <span>⚙️</span> Тохиргоо
        </div>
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
            <span
              style={{
                fontWeight: 800,
                fontSize: 18,
                letterSpacing: 1,
                color: "#1a2340",
              }}
            >
              ДАДЛАГА ЗУУЧЛАЛЫН СИСТЕМ
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 20, cursor: "pointer" }}>🔔</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#f0f3ff",
                borderRadius: 8,
                padding: "6px 14px",
              }}
            >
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
                MT
              </div>
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                Монгол Телеком ХК
              </span>
              <span>▾</span>
            </div>
          </div>
        </div>

        {/* Welcome */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 24,
          }}
        >
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
              Сайн байна уу, Менежер!
            </h1>
            <p style={{ color: "#8a94a8", fontSize: 13 }}>
              Систем дэх өнөөдрийн тойм мэдээлэл.
            </p>
          </div>
          <button
            style={{
              background: "#e8610a",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "12px 22px",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            + ШИНЭ ЗАР НИЙТЛЭХ
          </button>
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
                padding: "20px 24px",
                boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#8a94a8",
                  marginBottom: 8,
                  letterSpacing: 0.5,
                }}
              >
                {s.label}
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#1a2340" }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
        >
          {/* Applications */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "22px",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 14 }}>
                ИРСЭН ХҮСЭЛТҮҮД
              </span>
              <span
                style={{ color: "#3b5bdb", fontSize: 12, cursor: "pointer" }}
              >
                Бүтдийг харах
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1.5fr auto",
                gap: 8,
                fontSize: 11,
                color: "#8a94a8",
                marginBottom: 10,
                paddingBottom: 8,
                borderBottom: "1px solid #f0f3ff",
              }}
            >
              <span>ОЮУТАН</span>
              <span>ОГНОО</span>
              <span>СТАТУС</span>
              <span></span>
            </div>
            {applications.map((app) => (
              <div
                key={app.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1.5fr auto",
                  gap: 8,
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: "1px solid #f8f9fc",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>
                    {app.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#8a94a8" }}>
                    {app.dept}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#4a5568" }}>{app.date}</div>
                <div>
                  {app.approved ? (
                    <span
                      style={{
                        background: "#e8f5e9",
                        color: "#2e7d32",
                        padding: "3px 10px",
                        borderRadius: 6,
                        fontSize: 11,
                        fontWeight: 600,
                        border: "1px solid #2e7d32",
                      }}
                    >
                      БАТЛАГДСАН
                    </span>
                  ) : (
                    <span
                      style={{
                        background: "#fff3e0",
                        color: "#e65100",
                        padding: "3px 10px",
                        borderRadius: 6,
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      хүлээгдэж байна
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {!app.approved && (
                    <>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "#3b5bdb",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                      >
                        ✓
                      </button>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "#e53e3e",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                      >
                        ✕
                      </button>
                    </>
                  )}
                  {app.approved && (
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        color: "#3b5bdb",
                        cursor: "pointer",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      ХАРАХ
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* My Jobs */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "22px",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 14 }}>
                МИНИЙ ЗАРУУД
              </span>
              <span
                style={{
                  background: "#e8f5e9",
                  color: "#2e7d32",
                  borderRadius: 12,
                  fontSize: 11,
                  padding: "2px 10px",
                }}
              >
                3 идэвхтэй
              </span>
            </div>
            {myJobs.map((job) => (
              <div
                key={job.title}
                style={{
                  borderRadius: 10,
                  border: "1px solid #e8ecf4",
                  padding: "16px",
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 14 }}>
                    {job.title}
                  </span>
                  <span
                    style={{
                      color: job.urgent ? "#e53e3e" : "#8a94a8",
                      fontSize: 11,
                      fontWeight: job.urgent ? 700 : 400,
                    }}
                  >
                    {job.daysAgo}
                  </span>
                </div>
                <div
                  style={{ fontSize: 11, color: "#8a94a8", marginBottom: 12 }}
                >
                  {job.dept} · {job.duration}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: "#8a94a8",
                    marginBottom: 6,
                  }}
                >
                  <span>ХҮСЭЛТИЙН ЯВЦ</span>
                  <span style={{ fontWeight: 700, color: "#1a2340" }}>
                    {job.current}/{job.total}ХҮСЭЛТ
                  </span>
                </div>
                <div
                  style={{
                    background: "#e8ecf4",
                    borderRadius: 4,
                    height: 6,
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      background: "#3b5bdb",
                      height: 6,
                      borderRadius: 4,
                      width: `${(job.current / job.total) * 100}%`,
                    }}
                  />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    style={{
                      flex: 1,
                      background: "none",
                      border: "1px solid #3b5bdb",
                      color: "#3b5bdb",
                      borderRadius: 6,
                      padding: "7px",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    ЗАСАХ
                  </button>
                  <button
                    style={{
                      flex: 1,
                      background: "none",
                      border: "1px solid #e53e3e",
                      color: "#e53e3e",
                      borderRadius: 6,
                      padding: "7px",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    ХААХ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add job */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: "20px",
            marginTop: 24,
            textAlign: "center",
            border: "2px dashed #e8ecf4",
            cursor: "pointer",
            color: "#8a94a8",
            fontWeight: 600,
            fontSize: 14,
            boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          }}
        >
          + ШИНЭ ЗАР НИЙТЛЭХ
        </div>

        <div
          style={{
            textAlign: "center",
            color: "#b0b8cc",
            fontSize: 11,
            marginTop: 28,
          }}
        >
          © 2025 ДАДЛАГА ЗУУЧЛАЛЫН СИСТЕМ. "МОНГОЛ ТЕЛЕКОМ ХК" УДИРДАГЫН ХЭСЭГ.
        </div>
      </main>
    </div>
  );
}
