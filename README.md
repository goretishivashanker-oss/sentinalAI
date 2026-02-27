# 🛡️ Sentinel AI: Autonomous Threat Intelligence & Mitigation Platform

**Sentinel AI** is a next-generation cybersecurity platform designed to move beyond traditional reactive defense. By combining live telemetry with autonomous AI agents, Sentinel AI proactively hunts threats, correlates cross-domain intelligence, and executes real-time network mitigation—all without human intervention.

Built for the future of automated defense, this platform is an entry for the [Insert Hackathon Name] Hackathon.

![Sentinel AI Architecture](https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield.svg)

---

## ✨ Key Features

- **🌐 Dynamic Simulation Engine**: A high-level Node.js backend that mathematically mathematically models and generates live cybersecurity threats (Zero-Days, Data Exfiltration, Privilege Escalation).
- **🤖 Proactive Hunter Fleet**: Autonomous "AI Agents" that continuously patrol Dark Web forums, external attack surfaces, and internal code repositories.
- **🧠 Neural Evolution**: A self-improving heuristic engine that learns from intercepted payloads and improves its detection accuracy over successive epochs.
- **🕸️ Strategic Intelligence Nexus**: A cross-domain correlation graph that links seemingly unrelated low-level anomalies (e.g., an IAM credential change and an EDR alert) to predict attack chains before lateral movement occurs.
- **⚡ Autonomous Remediation**: Live execution of IP blocking, credential rotation, and firewall updates, fully visualized in the UI.

---

## 🏗️ Architecture & Tech Stack

Sentinel AI is a decoupled, modern full-stack application built for maximum reactivity and performance.

### **Frontend (The Command Center)**
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (with custom Glassmorphism & Cyber themes)
- **Icons**: Lucide React
- **Architecture**: Deeply agentic UI components that individually poll the backend via `axios` every 5-9 seconds, ensuring smooth performance without overwhelming the browser or server.

### **Backend (The Neural Engine)**
- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **State Management**: In-memory ring buffers (`engine.ts`) capping at optimal array sizes to prevent memory leaks during prolonged simulations.
- **Engine Logic**: Concurrent continuous loops that spawn threats, process mitigations, update global region status, and evolve Neural net heuristics.

---

## 🚀 Getting Started

Follow these steps to run Sentinel AI locally on your machine.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Start the Backend Simulation Engine
Open a terminal and run the following:

```bash
cd "sentinel-ai-backend"
npm install
npm run start
```
*The backend will boot up on `http://localhost:3000`. You will immediately see the Autonomous Engine spinning up and emitting logs to the console as it begins generating threats.*

### 2. Start the Frontend Dashboard
Open a second, separate terminal and run the following:

```bash
cd "lovable-project-interface-main/lovable-project-interface-main"
npm install
npm run dev
```
*The frontend will boot up. Navigate to `http://localhost:8081` (or whatever port Vite provisions) in your browser.*

---

## 🎮 How to Demo (For Judges)

1. Open the Dashboard at the root path `/` or `/dashboard`.
2. Do **not** touch the keyboard or mouse.
3. Observe as the **Global Threat Map** and **Live Terminal** begin lighting up automatically.
4. Watch the **Autonomous Remediation** panel as the AI detects "Active" threats, moves them to "Investigating", and finally drops an Auto-Block Firewall rule, raising the "Mitigated" count.
5. Click over to the **Architecture** tab to view the live **Hunter Fleet** and **Strategic Nexus** mapping out cross-domain intelligence.

---

*“Encrypt. Protect. Defend.”*
