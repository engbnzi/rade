# RADE SOC Dashboard

A modern SOC (Security Operations Center) dashboard integrating real-time threat detection, AI-based anomaly scoring, SOAR automation, and MITRE ATT&CK mapping.

---

## 📌 Author
**Bandar Ahmed Alanazi**  
📧 Email: **Engbnzi@gmail.com**  
🔗 LinkedIn: https://sa.linkedin.com/in/engbnzi  

---

## 🚀 Features
- Real-time threat monitoring and replay simulation  
- AI-driven detection engine (XGBoost, Autoencoder, Embedding Encoder)  
- SOAR automated response engine  
  - ALERT  
  - BLOCK  
  - QUARANTINE  
- MITRE ATT&CK mapping for ATTACK events  
- Timeline-based threat navigation  
- Threat Intelligence dashboards  
- Incident review page  
- Clean Splunk-like UI  

---

## ⚙️ Tech Stack
### Frontend
- React (Vite)
- TailwindCSS
- Chart.js
- HeroIcons

### Backend
- FastAPI  
- Python 3.10  
- psutil  
- Custom ML Models  

### Data
- Custom simulation_traffic.json generator  
- MITRE ATT&CK tactic/technique annotations  

---

## 📂 Project Structure
```
rade-soc-dashboard/
│── public/
│   ├── simulation_traffic.json
│   └── generate_simulation.py
│
├── src/
│   ├── pages/
│   │   ├── RealTime.jsx
│   │   ├── ThreatActivity.jsx
│   │   ├── NotableEvents.jsx
│   │   ├── IncidentReview.jsx
│   │   ├── IncidentDetails.jsx
│   │   ├── SOAR.jsx
│   │   ├── AutoEncoder.jsx
│   │   └── MITRE.jsx
│   │
│   ├── context/
│   │   └── SimulationContext.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   └── App.jsx
│
└── package.json
```

---

## ▶️ How to Run (Development)
```
npm install
npm run dev
```

---

## 🛠 Backend API (FastAPI)
Start backend:

```
uvicorn api.app:app --reload
```

Backend provides:
- `/api/v1/predict`  
- `/health`  

---

## 🧪 Simulation
Regenerate simulated traffic:

```
cd public
python3 generate_simulation.py
```

---

## 🔒 License
This project is proprietary and protected.  
All rights reserved © **Bandar Ahmed Alanazi**.

