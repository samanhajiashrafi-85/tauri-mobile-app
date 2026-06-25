import { useState } from "react";

interface Step {
  id: number;
  title: string;
  titleFa: string;
  desc: string;
  cmd: string;
}

export default function App() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  const steps: Step[] = [
    {
      id: 0,
      title: "Prerequisites",
      titleFa: "پیش‌نیازها",
      desc: "Install Java JDK 17, download Android command-line tools, and set up your system environment variables (ANDROID_HOME & NDK_HOME).",
      cmd: "rustup target add aarch64-linux-android armv7-linux-androideabi"
    },
    {
      id: 1,
      title: "Initialize Android",
      titleFa: "راه‌اندازی اندروید",
      desc: "Integrate the Android source templates into your current Tauri project directory.",
      cmd: "npm run tauri android init"
    },
    {
      id: 2,
      title: "Network Setup",
      titleFa: "تنظیمات شبکه",
      desc: "Ensure your developer DNS or system proxy (Tun mode) is fully operational to bypass registry restrictions.",
      cmd: "npm config set registry https://registry.npmmirror.com/"
    },
    {
      id: 3,
      title: "Compile APK",
      titleFa: "کامپایل ای‌پی‌کی",
      desc: "Run the build pipeline. Rust compiles the core logic, and Gradle packages the final release APK.",
      cmd: "npm run tauri android build -- --apk"
    }
  ];

  const toggleStepComplete = (id: number) => {
    setCompletedSteps(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const totalProgress = Math.round(
    (Object.values(completedSteps).filter(Boolean).length / steps.length) * 100
  );

  // Custom Inline Styles for an Instant Modern Dark Theme
  const styles = {
    container: {
      backgroundColor: "#0f172a",
      color: "#f8fafc",
      minHeight: "100vh",
      fontFamily: "system-ui, sans-serif",
      padding: "2rem",
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center"
    },
    card: {
      backgroundColor: "#1e293b",
      borderRadius: "16px",
      padding: "2rem",
      width: "100%",
      maxWidth: "600px",
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
      border: "1px solid #334155"
    },
    header: {
      textAlign: "center" as const,
      marginBottom: "1.5rem"
    },
    progressBarOuter: {
      backgroundColor: "#334155",
      borderRadius: "999px",
      height: "10px",
      width: "100%",
      marginBottom: "2rem",
      overflow: "hidden"
    },
    progressBarInner: {
      backgroundColor: "#38bdf8",
      height: "100%",
      width: `${totalProgress}%`,
      transition: "width 0.4s ease-in-out"
    },
    stepRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem",
      borderRadius: "8px",
      marginBottom: "0.75rem",
      backgroundColor: "#1e293b",
      border: "1px solid #334155",
      cursor: "pointer",
      transition: "all 0.2s ease"
    },
    activeStepRow: {
      backgroundColor: "#1e293b",
      border: "1px solid #38bdf8"
    },
    cmdBox: {
      backgroundColor: "#020617",
      color: "#34d399",
      fontFamily: "monospace",
      padding: "1rem",
      borderRadius: "8px",
      marginTop: "1.5rem",
      border: "1px solid #1e293b",
      overflowX: "auto" as const
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
            Tauri APK Builder Guide
          </h1>
          <p style={{ color: "#94a3b8" }}>برنامه پویا راهنمای ساخت ای‌پی‌کی</p>
        </div>

        {/* Dynamic Progress Tracking */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
          <span style={{ color: "#94a3b8", fontSize: "0.875rem" }}>Progress</span>
          <span style={{ color: "#38bdf8", fontWeight: "bold" }}>{totalProgress}%</span>
        </div>
        <div style={styles.progressBarOuter}>
          <div style={styles.progressBarInner}></div>
        </div>

        {/* Dynamic Steps List */}
        <div>
          {steps.map((step) => {
            const isSelected = activeStep === step.id;
            const isDone = !!completedSteps[step.id];
            return (
              <div 
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                style={{
                  ...styles.stepRow,
                  ...(isSelected ? styles.activeStepRow : {})
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <input 
                    type="checkbox" 
                    checked={isDone}
                    onChange={() => toggleStepComplete(step.id)}
                    onClick={(e) => e.stopPropagation()} 
                    style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  />
                  <div>
                    <div style={{ fontWeight: "600" }}>{step.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{step.titleFa}</div>
                  </div>
                </div>
                <span style={{ color: isSelected ? "#38bdf8" : "#475569" }}>➔</span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Context Panel */}
        <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "#0f172a", borderRadius: "8px" }}>
          <h3 style={{ fontWeight: "600", marginBottom: "0.5rem", color: "#38bdf8" }}>
            Details: {steps[activeStep].title}
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: "1.5" }}>
            {steps[activeStep].desc}
          </p>
          <div style={styles.cmdBox}>
            <span style={{ color: "#64748b" }}>$ </span>
            {steps[activeStep].cmd}
          </div>
        </div>
      </div>
    </div>
  );
}