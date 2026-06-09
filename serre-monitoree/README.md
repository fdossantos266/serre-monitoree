# 🌱 Serre Monitorée

Projet de monitoring IoT pour serres agricoles développé dans le cadre du **BTS CIEL - Épreuve E6.2**  
Lycée Félix le Dantec, Lannion — Session 2025-2026  
Client : *Hortus & Olitor*

---

## 📋 Description

Application web de supervision en temps réel de serres équipées de capteurs ESP32 (température, humidité air/sol, luminosité). Le système collecte les données via MQTT, les stocke en base PostgreSQL, et les affiche sur un dashboard interactif avec système d'alertes.

---

## 🏗️ Architecture

```
ESP32 (capteurs) ──MQTT──► Raspberry Pi 5
                              ├── Broker MQTT (Mosquitto)
                              ├── Backend Node.js/Express
                              └── Base de données PostgreSQL
                                        │
                                        ▼
                              Frontend React (Vite)
```

---

## 🚀 Lancer le projet

### Prérequis

- Node.js >= 18
- npm >= 9
- (Production) PostgreSQL + Mosquitto sur Raspberry Pi

### 1. Cloner le projet

```bash
git clone https://github.com/TON_USER/serre-monitoree.git
cd serre-monitoree
```

### 2. Backend (serveur mock de démo)

```bash
cd backend
npm install
node server.js
# Serveur démarré sur http://localhost:3000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
# Application disponible sur http://localhost:5173
```

---

## 🔀 Switcher entre Démo et Raspberry

L'application permet de basculer entre deux environnements **sans redémarrage** :

| Mode | URL | Usage |
|------|-----|-------|
| 🎭 Démo | `localhost:3000` | Données simulées, développement |
| 🍓 Raspberry Pi | `172.20.21.34:3000` | Données réelles de la serre |

**Comment switcher :** Ouvrir le menu latéral → cliquer sur le badge d'environnement → page Paramètres → Activer l'environnement souhaité.

---

## 📁 Structure du projet

```
serre-monitoree/
├── backend/
│   ├── server.js          # Serveur Express (mock démo)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── config/
│   │   │   └── environnements.ts   # Config URL demo/raspberry
│   │   ├── components/
│   │   │   ├── Layout.tsx          # Header + popups alertes
│   │   │   ├── Sidebar.tsx         # Navigation
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx       # Vue temps réel
│   │   │   ├── Serres.tsx          # Gestion des serres
│   │   │   ├── Alertes.tsx         # Historique + acquittement
│   │   │   ├── Stats.tsx           # Graphiques 24h
│   │   │   ├── Admin.tsx           # Administration
│   │   │   └── Parametres.tsx      # Switcher environnement
│   │   ├── services/
│   │   │   └── api.ts              # Appels HTTP axios
│   │   └── types/
│   │       └── index.ts            # Types TypeScript
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

---

## 🔌 API Backend

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/health` | État du serveur et MQTT |
| GET | `/api/sensors` | Liste des capteurs |
| GET | `/api/sensors/:id/data?hours=24` | Données historiques |
| GET | `/api/alerts?acknowledged=false` | Liste des alertes |
| POST | `/api/alerts/:id/acknowledge` | Acquitter une alerte |
| POST | `/api/alerts/acknowledge-all` | Acquitter toutes les alertes |
| GET | `/api/statistics?hours=24` | Statistiques agrégées |

---

## 🛠️ Stack technique

**Frontend**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Recharts (graphiques)
- Axios (requêtes HTTP)
- React Router v6

**Backend**
- Node.js + Express
- PostgreSQL (production)
- MQTT / Mosquitto (production)
- Docker (déploiement)

**Matériel**
- ESP32 LilyGO T-Higrow (capteurs)
- Raspberry Pi 5 (serveur)

---

## 👥 Équipe

| Rôle | Responsabilité |
|------|---------------|
| Étudiant 1 | Firmware ESP32 / Capteurs IoT |
| Étudiant 2 | Backend / Base de données |
| Étudiant 3 | Interface Web Frontend |

Encadrant : Erwann Le Quéméner

---

## 📄 Licence

Projet académique — BTS CIEL 2025-2026
