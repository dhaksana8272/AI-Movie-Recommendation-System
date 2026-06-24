# 🎬 AI Movie Recommendation System using Deep Learning

## 📌 Project Overview

The AI Movie Recommendation System is an intelligent movie recommendation platform that leverages Deep Learning and Machine Learning techniques to provide personalized movie suggestions based on user preferences, ratings, viewing history, moods, and movie similarities.

The system is designed to enhance user experience by delivering highly relevant movie recommendations while also providing explainable insights into why a movie was recommended.

This project combines modern web development with Artificial Intelligence to create a user-friendly recommendation platform similar to Netflix, Amazon Prime, and Disney+ recommendation engines.

---

## 🚀 Key Features

### 🔐 User Authentication

* User Registration
* User Login
* JWT Token Authentication
* Secure Password Hashing

### 🎯 Personalized Recommendations

* User-specific movie recommendations
* Deep Learning based recommendation engine
* Learns from user ratings and interactions

### 🎭 Mood-Based Recommendations

Users can select moods such as:

* Happy 😊
* Sad 😔
* Excited 🤩
* Romantic ❤️
* Relaxed 😌

The system recommends movies based on the selected mood.

### 🔥 Trending Movies

* Displays currently popular movies
* Based on rating counts and average ratings

### 🎬 Similar Movie Recommendations

* Find movies similar to a selected movie
* Content-based filtering approach

### 🔍 Movie Search

* Search movies by title
* Real-time search functionality

### 🎭 Genre-Based Filtering

Browse movies by genres such as:

* Action
* Adventure
* Comedy
* Drama
* Romance
* Thriller
* Sci-Fi
* Animation

### ⭐ Movie Rating System

Users can:

* Select movies
* Provide ratings (1-5)
* Influence future recommendations

### ❤️ Favorites / Watchlist

* Save favorite movies
* Quick access to preferred movies
* Local storage-based watchlist

### 🧠 Explainable AI

Provides reasoning behind recommendations such as:

* Similar user preferences
* Similar movie characteristics
* Rating patterns

### 🌙 Dark Mode

* Modern UI experience
* Light/Dark theme switching
* User preference persistence

### 🎨 Modern User Interface

* Glassmorphism design
* Responsive layout
* Interactive movie cards
* Hover animations
* Loading spinners
* Toast notifications

---

## 🏗️ System Architecture

Frontend (HTML, CSS, JavaScript)
↓
FastAPI Backend
↓
Recommendation Engine
↓
TensorFlow Deep Learning Model
↓
Movie Dataset & User Ratings Database

---

## 🧠 AI & Machine Learning Components

### Deep Learning Recommendation Model

The recommendation engine uses:

* TensorFlow
* Keras
* Embedding Layers
* Neural Collaborative Filtering

### Recommendation Techniques

#### 1. Collaborative Filtering

Recommends movies based on user-user and item-item interactions.

#### 2. Content-Based Filtering

Suggests movies with similar genres and characteristics.

#### 3. Hybrid Recommendation

Combines collaborative and content-based approaches to improve accuracy.

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### Backend

* FastAPI
* Uvicorn

### AI / ML

* TensorFlow
* Keras
* NumPy
* Pandas
* Scikit-Learn

### Authentication

* JWT
* Passlib
* Bcrypt

### Database

* CSV Dataset
* User Ratings Storage

### APIs

* TMDB API (Movie Posters)

---

## 📂 Project Structure

```text
MOVIES-DEEPLEARNING
│
├── backend
│   │
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── ml
│   │   ├── models
│   │   ├── schemas
│   │   └── services
│   │
│   ├── requirements.txt
│   └── main.py
│
├── frontend
│   ├── index.html
│   ├── dashboard.html
│   ├── recommendations.html
│   ├── trending.html
│   ├── favorites.html
│   ├── style.css
│   └── script.js
│
├── dataset
│
├── README.md
│
└── .gitignore
```

---

## ⚙️ Installation Guide

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/AI-Movie-Recommendation-System.git
```

```bash
cd AI-Movie-Recommendation-System
```

---

### 2️⃣ Create Virtual Environment

```bash
cd backend
```

```bash
python -m venv venv
```

Activate:

#### Windows

```bash
venv\Scripts\activate
```

#### Linux/Mac

```bash
source venv/bin/activate
```

---

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

### 5️⃣ Launch Frontend

Open:

```text
frontend/index.html
```

or use Live Server in VS Code.

---

## 🔑 TMDB API Configuration

This project uses TMDB for movie posters.

1. Create a TMDB account.
2. Generate API key.
3. Add your API key:

```python
TMDB_API_KEY = "YOUR_API_KEY"
```

---

## 📊 Dataset

The recommendation engine uses movie datasets containing:

* Movie IDs
* Movie Titles
* Genres
* User Ratings
* User IDs

Popular sources include:

* MovieLens Dataset
* TMDB Movie Dataset

---

## 🎯 Future Enhancements

* User Profile Management
* Movie Reviews & Comments
* Admin Dashboard
* Recommendation Analytics
* Email Notifications
* AI Chat Assistant
* Watch History Tracking
* Cloud Deployment
* Docker Support
* Mobile Application

---

## 📸 Application Screenshots

### Home Page

(Add screenshot here)

### Dashboard

(Add screenshot here)

### Recommendations

(Add screenshot here)

### Trending Movies

(Add screenshot here)

### Favorites

(Add screenshot here)

### Dark Mode

(Add screenshot here)

---

## 🎓 Academic Relevance

This project demonstrates:

* Artificial Intelligence
* Deep Learning
* Recommendation Systems
* Full Stack Development
* Authentication & Security
* API Integration
* Explainable AI

Suitable for:

* Final Year Projects
* Hackathons
* AI Competitions
* Portfolio Projects
* Internship Demonstrations

---

## 👨‍💻 Author

**Dhaksana R**

Artificial Intelligence & Machine Learning Enthusiast

Passionate about:

* Deep Learning
* Generative AI
* Recommendation Systems
* Full Stack AI Applications
* Cybersecurity & AI

---

## 📜 License

This project is intended for educational and research purposes.

Feel free to modify, improve, and extend the system for learning and development.

---

⭐ If you found this project useful, consider giving it a star on GitHub!
