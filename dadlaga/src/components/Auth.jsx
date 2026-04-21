import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MAJORS = ["Компьютерийн Ухаан", "Эдийн Засаг", "Хууль Зүй", "Менежмент"];
const DEPARTMENTS = [
  "Компьютерийн Ухааны Тэнхим",
  "Эдийн Засгийн Тэнхим",
  "Хууль Зүйн Тэнхим",
  "Менежментийн Тэнхим",
];
const INDUSTRIES = [
  "Мэдээллийн Технологи",
  "Санхүү, Банк",
  "Уул Уурхай",
  "Худалдаа",
  "Аялал Жуулчлал",
  "Боловсрол",
  "Бусад",
];

function LeftPanel() {
  return (
    <div style={styles.left}>
      {/* Logo */}
      <div style={styles.logoArea}>
        <div style={styles.logoCircle}>ИС</div>
        <div>
          <div style={styles.logoTitle}>Монгол Их Сургууль</div>
          <div style={styles.logoSub}>UNIVERSITY OF MONGOLIA</div>
        </div>
      </div>

      {/* Hero */}
      <div>
        <h1 style={styles.heroTitle}>
          Дадлага Зуучлалын{" "}
          <span style={{ color: "#f5922e" }}>Нэгдсэн Мэдээллийн</span> Систем
        </h1>
        <div style={styles.orangeBar} />
        <p style={styles.heroSub}>
          Оюутан • Компани • Багш нарыг холбосон нэгдсэн платформ
        </p>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        {[
          { icon: "🎓", num: "500+", label: "Оюутан" },
          { icon: "🏢", num: "120+", label: "Компани" },
          { icon: "👤", num: "80+", label: "Багш" },
        ].map(({ icon, num, label }) => (
          <div key={label}>
            <div style={styles.statIcon}>{icon}</div>
            <div style={styles.statNum}>{num}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={styles.label}>{label}</label>
      {children}
    </div>
  );
}

function Input({ icon, ...props }) {
  return (
    <div style={{ position: "relative" }}>
      {icon && <span style={styles.inputIcon}>{icon}</span>}
      <input
        style={{ ...styles.input, paddingLeft: icon ? 34 : 12 }}
        {...props}
      />
    </div>
  );
}

function Select({ icon, children, ...props }) {
  return (
    <div style={{ position: "relative" }}>
      {icon && <span style={styles.inputIcon}>{icon}</span>}
      <select
        style={{ ...styles.input, paddingLeft: icon ? 34 : 12 }}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

function StatusBadge() {
  return (
    <div style={{ display: "flex", alignItems: "center", padding: "8px 0" }}>
      <span style={styles.statusBadge}>
        <span style={styles.statusDot} />
        Идэвхтэй
      </span>
      <span style={styles.statusAuto}>АВТОМАТААР</span>
    </div>
  );
}

function Footer() {
  return (
    <div style={styles.footer}>
      © 2024 ДАДЛАГА ЗУУЧЛАЛЫН НЭГДСЭН СИСТЕМ.{" "}
      <span style={{ color: "#1e3a6e", fontWeight: 500 }}>• СИСТЕМ ХЭВИЙН</span>
    </div>
  );
}

// ── Login View ──────────────────────────────────────────────
function LoginView({ onRegister }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const roles = [
    { id: "student", icon: "🎓", label: "Оюутан" },
    { id: "company", icon: "🏢", label: "Компани" },
    { id: "teacher", icon: "👤", label: "Багш" },
  ];

  return (
    <>
      <h2 style={styles.heading}>Нэвтрэх</h2>
      <p style={styles.subtitle}>
        Та өөрийн эрхийн төрлийг сонгоно уу{" "}
        <span style={{ color: "#22c55e", fontWeight: 500 }}>• идэвхтэй</span>
      </p>

      {/* Role tabs */}
      <div style={styles.roleTabs}>
        {roles.map((r) => (
          <button
            key={r.id}
            onClick={() => setRole(r.id)}
            style={{
              ...styles.roleTab,
              ...(role === r.id ? styles.roleTabActive : {}),
            }}
          >
            <span style={{ fontSize: 22 }}>{r.icon}</span>
            {r.label}
          </button>
        ))}
      </div>

      <FormGroup label="И-мэйл хаяг">
        <Input icon="@" type="email" placeholder="example@num.edu.mn" />
      </FormGroup>
      <FormGroup label="Нууц үг">
        <Input icon="🔒" type="password" placeholder="••••••••" />
      </FormGroup>

      <button
        style={styles.btnPrimary}
        onClick={() => {
          if (role === "student") navigate("/student");
          if (role === "teacher") navigate("/teacher");
          if (role === "company") navigate("/company");
        }}
      >
        Нэвтрэх
      </button>
      <div style={styles.forgot}>Нууц үг мартсан уу?</div>
      <div style={styles.orDivider}>эсвэл</div>
      <button style={styles.btnSecondary} onClick={() => onRegister(role)}>
        Бүртгүүлэх
      </button>
      <Footer />
    </>
  );
}

// ── Student Register View ────────────────────────────────────
function StudentRegView({ onBack }) {
  return (
    <>
      <h2 style={styles.heading}>Оюутны Бүртгэл</h2>
      <p style={styles.subtitle}>
        Дадлагын системд бүртгүүлэхийн тулд доорх мэдээллийг үнэн зөв бөглөнө
        үү.
      </p>

      <FormGroup label="Бүтэн нэр">
        <Input
          icon="👤"
          type="text"
          placeholder="Та өөрийн овог нэрийг оруулна уу"
        />
      </FormGroup>

      <div style={styles.formRow}>
        <FormGroup label="Имэйл хаяг">
          <Input icon="✉" type="email" placeholder="student@num.edu..." />
        </FormGroup>
        <FormGroup label="Утасны дугаар">
          <Input icon="📞" type="tel" placeholder="88******" />
        </FormGroup>
      </div>

      <FormGroup label="Мэргэжил">
        <Select icon="📚">
          <option value="">Сонгох...</option>
          {MAJORS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </Select>
      </FormGroup>

      <div style={styles.formRow}>
        <FormGroup label="Элссэн огноо">
          <Input icon="📅" type="date" />
        </FormGroup>
        <FormGroup label="Голч дун (GPA)">
          <Input
            icon="⭐"
            type="number"
            step="0.1"
            min="0"
            max="4"
            placeholder="0.0 - 4.0"
          />
        </FormGroup>
      </div>

      <FormGroup label="Төлөв">
        <StatusBadge />
      </FormGroup>

      <button style={styles.btnPrimary}>Бүртгүүлэх</button>
      <div style={styles.backLink} onClick={onBack}>
        ← Буцах
      </div>
      <div style={styles.alreadyLink}>
        Хаягтай юу?{" "}
        <span
          style={{ color: "#1e3a6e", fontWeight: 500, cursor: "pointer" }}
          onClick={onBack}
        >
          Нэвтрэх
        </span>
      </div>
      <Footer />
    </>
  );
}

// ── Teacher Register View ────────────────────────────────────
function TeacherRegView({ onBack }) {
  return (
    <>
      <h2 style={styles.heading}>Багшийн Бүртгэл</h2>
      <p style={styles.subtitle}>
        Дадлагын системд бүртгүүлэхийн тулд доорх мэдээллийг үнэн зөв бөглөнө
        үү.
      </p>

      <FormGroup label="Бүтэн нэр">
        <Input
          icon="👤"
          type="text"
          placeholder="Та өөрийн овог нэрийг оруулна уу"
        />
      </FormGroup>

      <div style={styles.formRow}>
        <FormGroup label="Имэйл хаяг">
          <Input icon="✉" type="email" placeholder="teacher@num.edu..." />
        </FormGroup>
        <FormGroup label="Утасны дугаар">
          <Input icon="📞" type="tel" placeholder="88******" />
        </FormGroup>
      </div>

      <FormGroup label="Тэнхим">
        <Select icon="🏫">
          <option value="">Сонгох...</option>
          {DEPARTMENTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </Select>
      </FormGroup>

      <FormGroup label="Мэргэжил">
        <Input
          icon="📚"
          type="text"
          placeholder="Мэргэжлийн чиглэлээ оруулна уу"
        />
      </FormGroup>

      <FormGroup label="Төлөв">
        <StatusBadge />
      </FormGroup>

      <button style={styles.btnPrimary}>Бүртгүүлэх</button>
      <div style={styles.backLink} onClick={onBack}>
        ← Буцах
      </div>
      <div style={styles.alreadyLink}>
        Хаягтай юу?{" "}
        <span
          style={{ color: "#1e3a6e", fontWeight: 500, cursor: "pointer" }}
          onClick={onBack}
        >
          Нэвтрэх
        </span>
      </div>
      <Footer />
    </>
  );
}

// ── Company Register View ────────────────────────────────────
function CompanyRegView({ onBack }) {
  return (
    <>
      <h2 style={styles.heading}>Компанийн Бүртгэл</h2>
      <p style={styles.subtitle}>
        Дадлагын системд бүртгүүлэхийн тулд доорх мэдээллийг үнэн зөв бөглөнө
        үү.
      </p>

      <FormGroup label="Компани нэр">
        <Input
          icon="🏢"
          type="text"
          placeholder="Компанийн нэрийг оруулна уу"
        />
      </FormGroup>

      <FormGroup label="Үйл ажиллагааны чиглэл">
        <Select icon="📋">
          <option value="">Сонгох...</option>
          {INDUSTRIES.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </Select>
      </FormGroup>

      <div style={styles.formRow}>
        <FormGroup label="Холбоо барих хүн">
          <Input icon="👤" type="text" placeholder="Нэр..." />
        </FormGroup>
        <FormGroup label="Утасны дугаар">
          <Input icon="📞" type="tel" placeholder="88******" />
        </FormGroup>
      </div>

      <FormGroup label="Имэйл хаяг">
        <Input icon="✉" type="email" placeholder="info@company.mn" />
      </FormGroup>

      <FormGroup label="Хаяг">
        <Input icon="📍" type="text" placeholder="Компанийн хаяг" />
      </FormGroup>

      <FormGroup label="Улсын бүртгэлийн дугаар (Регистр)">
        <Input icon="🪪" type="text" placeholder="Регистрийн дугаар" />
      </FormGroup>

      <FormGroup label="Төлөв">
        <StatusBadge />
      </FormGroup>

      <button style={styles.btnPrimary}>Бүртгүүлэх</button>
      <div style={styles.backLink} onClick={onBack}>
        ← Буцах
      </div>
      <div style={styles.alreadyLink}>
        Хаягтай юу?{" "}
        <span
          style={{ color: "#1e3a6e", fontWeight: 500, cursor: "pointer" }}
          onClick={onBack}
        >
          Нэвтрэх
        </span>
      </div>
      <Footer />
    </>
  );
}

// ── Main App ─────────────────────────────────────────────────
export default function AuthPages() {
  // view: "login" | "student" | "teacher" | "company"
  const [view, setView] = useState("login");
  console.log(view);

  return (
    <div style={styles.page}>
      <LeftPanel />
      <div style={styles.right}>
        <div style={styles.langSwitch}>
          Монгол <span style={styles.langSep}>|</span>
          <span style={{ cursor: "pointer", fontWeight: 500 }}>EN</span>
        </div>

        {view === "login" && <LoginView onRegister={(role) => setView(role)} />}
        {view === "student" && (
          <StudentRegView onBack={() => setView("login")} />
        )}
        {view === "teacher" && (
          <TeacherRegView onBack={() => setView("login")} />
        )}
        {view === "company" && (
          <CompanyRegView onBack={() => setView("login")} />
        )}
      </div>
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    overflow: "hidden",
    fontFamily: "sans-serif",
  },
  left: {
    width: "42%",
    background: "#1e3a6e",
    padding: "2.5rem 2rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    color: "white",
    backgroundImage:
      "repeating-linear-gradient(135deg,rgba(255,255,255,.03) 0,rgba(255,255,255,.03) 20px,transparent 20px,transparent 40px)",
  },
  logoArea: { display: "flex", alignItems: "center", gap: 12 },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 13,
    color: "#1e3a6e",
    flexShrink: 0,
  },
  logoTitle: { fontSize: 13, fontWeight: 600 },
  logoSub: { fontSize: 10, opacity: 0.6, letterSpacing: 0.5 },
  heroTitle: {
    fontSize: 26,
    fontWeight: 700,
    lineHeight: 1.3,
    marginBottom: 12,
  },
  orangeBar: {
    width: 36,
    height: 4,
    background: "#f5922e",
    borderRadius: 2,
    margin: "12px 0 16px",
  },
  heroSub: { fontSize: 13, opacity: 0.75 },
  stats: { display: "flex", gap: "2rem" },
  statIcon: { fontSize: 14, opacity: 0.7 },
  statNum: { fontSize: 20, fontWeight: 700 },
  statLabel: { fontSize: 11, opacity: 0.6 },
  right: {
    flex: 1,
    background: "#fff",
    padding: "2rem 2.5rem",
    overflowY: "auto",
  },
  langSwitch: {
    textAlign: "right",
    fontSize: 13,
    color: "#6b7280",
    marginBottom: "1.5rem",
  },
  langSep: { margin: "0 6px" },
  heading: { fontSize: 22, fontWeight: 500, marginBottom: 6, color: "#111827" },
  subtitle: { fontSize: 13, color: "#6b7280", marginBottom: "1.5rem" },
  roleTabs: { display: "flex", gap: 10, marginBottom: "1.5rem" },
  roleTab: {
    flex: 1,
    border: "1.5px solid #e5e7eb",
    borderRadius: 8,
    padding: "10px 8px",
    textAlign: "center",
    cursor: "pointer",
    fontSize: 12,
    color: "#6b7280",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    background: "transparent",
  },
  roleTabActive: { borderColor: "#f5922e", color: "#f5922e" },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 500,
    color: "#111827",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    padding: "9px 12px",
    border: "0.5px solid #d1d5db",
    borderRadius: 8,
    fontSize: 13,
    color: "#111827",
    outline: "none",
    background: "#fff",
    boxSizing: "border-box",
  },
  inputIcon: {
    position: "absolute",
    left: 11,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 14,
    opacity: 0.4,
    pointerEvents: "none",
  },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  btnPrimary: {
    width: "100%",
    padding: 11,
    background: "#f5922e",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 8,
  },
  btnSecondary: {
    width: "100%",
    padding: 11,
    background: "transparent",
    color: "#111827",
    border: "1.5px solid #1e3a6e",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 8,
  },
  forgot: {
    textAlign: "center",
    fontSize: 13,
    fontWeight: 500,
    color: "#1e3a6e",
    marginTop: 10,
    cursor: "pointer",
  },
  orDivider: {
    textAlign: "center",
    fontSize: 12,
    color: "#9ca3af",
    margin: "12px 0",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    color: "#22c55e",
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#22c55e",
  },
  statusAuto: {
    fontSize: 11,
    color: "#9ca3af",
    marginLeft: "auto",
    letterSpacing: 0.5,
  },
  backLink: {
    textAlign: "center",
    fontSize: 13,
    color: "#6b7280",
    marginTop: 10,
    cursor: "pointer",
  },
  alreadyLink: {
    textAlign: "center",
    fontSize: 13,
    color: "#6b7280",
    marginTop: 12,
  },
  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#9ca3af",
    marginTop: "1.5rem",
  },
};
