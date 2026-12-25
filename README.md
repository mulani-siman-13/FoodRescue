# 🍽️ MealBridge
### AI-Powered Food Rescue Platform

MealBridge is an AI-powered food rescue platform designed to reduce food waste by connecting food donors, NGOs, and volunteers through a centralized digital solution.

The platform aims to make surplus food donation more accessible, efficient, and organized, helping redirect excess food toward communities in need.

Developed as part of **AI for Good Hackathon 2026**.

---

## 🌍 Problem Statement

Restaurants, hotels, and catering businesses generate significant amounts of surplus food, while many communities continue to experience food insecurity.

A lack of efficient coordination between food donors and NGOs makes it difficult to redistribute surplus food before it becomes unsuitable for consumption.

## 💡 Our Solution

MealBridge aims to bridge this gap through technology.

- 🍽️ Food donors can register surplus food donations.
- 🤖 AI-assisted food image analysis provides useful food insights.
- 📍 NGOs can discover available food donations.
- 🚚 Volunteers can support food pickup and delivery.
- ❤️ Surplus food can reach people instead of landfills.

---

## ✨ Key Features

### 🏠 Home Dashboard
- Responsive landing page.
- Food rescue information and impact statistics.
- Donation platform navigation.

### 🍴 Donor Portal
- Register food donations.
- Enter food quantity and details.
- Upload food images for AI analysis.

### 🤖 AI Food Analysis
Integrated Google Gemini API for image-based food analysis, including:
- Food identification.
- Estimated meal information.
- Freshness-related insights.
- Recommended pickup window.

### 📦 Live Donations
- Browse available food donations.
- View food details and quantities.
- Identify donation opportunities.

### 🚚 Pickups and History
- View donation and pickup information.
- Maintain a record of food rescue activities.

### 🔐 Backend and Database
- User registration API.
- Password hashing using bcrypt.
- PostgreSQL database integration.
- Express.js REST API.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| AI Integration | Google Gemini API |
| Authentication | bcrypt |
| File Handling | Multer |
| Maps | Leaflet.js, OpenStreetMap |
| Version Control | Git, GitHub |

---

## 🏗️ Project Structure

```text
MealBridge/
│
├── css/
├── js/
├── images/
├── server/
│   ├── auth.js
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── index.html
├── donate.html
├── donations.html
├── history.html
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd FoodRescue
```

### 3. Install dependencies

Install the root project dependencies:

```bash
npm install
```

Install backend dependencies if the server has its own package.json:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add your own credentials:

```env
GEMINI_API_KEY=your_gemini_api_key

DB_HOST=localhost
DB_PORT=5432
DB_NAME=mealbridge_db
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
```

### 5. Set up PostgreSQL

- Install PostgreSQL.
- Create a database named `mealbridge_db`.
- Execute the project's database schema SQL scripts.

### 6. Start the backend

From the `server` directory:

```bash
node server.js
```

The backend server runs at:

```text
http://localhost:3000
```

### 7. Run the frontend

Open the project in VS Code and launch the frontend using Live Server.

---

## 📸 Project Screenshots

Add screenshots of the actual application inside a `screenshots/` directory.

Suggested screenshots:

- Home Dashboard
- Donor Portal
- AI Food Analysis
- Live Donations
- Pickup History

---

## 👥 Team Humanova

## 👩‍💻 My Contributions

**Siman Mulani – Project Concept & Development**

- Conceptualized the MealBridge project idea.
- Led the frontend development using HTML, CSS and JavaScript.
- Developed the backend using Node.js and Express.js.
- Worked on PostgreSQL database integration.
- Collaborated on API development and GitHub version control.

## 👥 Team Humanova

- **Siman Mulani** – Project Concept & Frontend/Backend Development
- **Bhagyashree Patil** – API Development and GitHub Collaboration
- **Sidhika Pandilwar** – Presentation and Project Documentation

*MealBridge was developed collaboratively as a team hackathon project.*
---

## ❤️ Built For

**AI for Good Hackathon 2026**

*Reducing food waste through Artificial Intelligence and community collaboration.*

---

⭐ Every rescued meal is a step toward a world where good food never goes to waste.