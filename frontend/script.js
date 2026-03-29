const BASE_URL = "http://127.0.0.1:8000";

// SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;
// let selectedRating = 0;
function showLoader() {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "block";
}

function hideLoader() {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 3000);
function showToast(message, type = "success") {

    const container = document.getElementById("toastContainer");

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerText = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}
// SWITCH LOGIN/REGISTER
function showRegister() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
}

function showLogin() {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("registerBox").style.display = "none";
}

// LOGIN
// async function login() {
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     const res = await fetch(`${BASE_URL}/auth/login`, {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({ email, password })
//     });

//     const data = await res.json();

//     if (data.access_token) {
//         localStorage.setItem("token", data.access_token);
//         window.location.href = "recommendations.html";
//     } else {
//         alert("Login failed");
//     }
// }
async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.access_token) {
        localStorage.setItem("token", data.access_token);

        // ✅ REDIRECT TO DASHBOARD
        window.location.href = "dashboard.html";

    } else {
        showToast("Login failed", "error");
    }
}

// REGISTER
// async function register() {
//     const username = document.getElementById("reg_username").value;
//     const email = document.getElementById("reg_email").value;
//     const password = document.getElementById("reg_password").value;

//     const res = await fetch(`${BASE_URL}/auth/register`, {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({ username, email, password })
//     });

//     alert("Registered successfully!");
// }
async function register() {
    const username = document.getElementById("reg_username").value;
    const email = document.getElementById("reg_email").value;
    const password = document.getElementById("reg_password").value;

    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();
    localStorage.setItem("userId", data.user_id);

    // alert("Registered successfully!");
    // alert("Registration successful! Your User ID: " + data.user_id);
    showToast("Registration successful!");

    // ✅ SWITCH BACK TO LOGIN BOX
    showLogin();
}

// SERVICES CLICK
function goToApp() {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first");
        return;
    }

    window.location.href = "recommendations.html";
}
function logout() {
    localStorage.removeItem("token");

    // ✅ REDIRECT TO HOME PAGE
    window.location.href = "index.html";
}
window.onload = () => {
    const token = localStorage.getItem("token");

    // If on dashboard & not logged in → redirect
    if (window.location.pathname.includes("dashboard.html") && !token) {
        alert("Please login first");
        window.location.href = "index.html";
    }
};
function openFeature(page) {
    window.location.href = page;
}
// LOAD TRENDING MOVIES
async function loadTrendingMovies() {
    try {
        showLoader();
        console.log("Fetching trending movies...");

        const res = await fetch(`${BASE_URL}/recommend/trending`);

        if (!res.ok) {
            throw new Error("API failed");
        }

        const data = await res.json();
        console.log(data);

        const grid = document.getElementById("movieGrid");
        grid.innerHTML = "";

        data.forEach(movie => {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">⭐ Rating: ${movie.avg_rating.toFixed(2)}</div>
                <div class="movie-info">👥 Votes: ${movie.rating_count}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
                      `;

            grid.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading movies:", error);
        alert("Failed to load movies. Check backend.");
    }
    finally{
        hideLoader();
    }
}
    // window.onload = function () {
    //     const path = window.location.href;

    //     if (path.includes("trending.html")) {
    //         loadTrendingMovies();
    //     }
    // };
async function loadAllMovies() {
    try {
        showLoader();
        console.log("Fetching all movies...");

        const res = await fetch(`${BASE_URL}/movies/all`);
        const data = await res.json();

        const grid = document.getElementById("allMoviesGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            // TEMP image (we'll replace with TMDB later)
            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🆔 ID: ${movie.movieId}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to load movies");
    }
    finally{
        hideLoader();
    }
}

// window.onload = function () {

//     const path = window.location.href;

//     if (path.includes("trending.html")) {
//         loadTrendingMovies();
//     }

//     if (path.includes("all_movies.html")) {
//         loadAllMovies();
//     }

// };

async function searchMovies() {
    const query = document.getElementById("searchInput").value;

    if (query.length < 2) return; // avoid too many requests

    try {
        showLoader();
        console.log("Searching:", query);

        const res = await fetch(`${BASE_URL}/movies/search?query=${query}`);
        const data = await res.json();

        const grid = document.getElementById("searchGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
    }
    finally{
        hideLoader();
    }
}

async function searchByGenre() {

    const genre = document.getElementById("genreSelect").value;

    if (!genre) return;

    try {
        showLoader();
        console.log("Genre:", genre);

        const res = await fetch(`${BASE_URL}/movies/genre/${genre.toLowerCase()}`);
        const data = await res.json();

        const grid = document.getElementById("genreGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>

            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to fetch genre movies");
    }
    finally{
        hideLoader();
    }
}

async function searchForSimilar() {

    const query = document.getElementById("similarInput").value;

    if (query.length < 2) return;

    const res = await fetch(`${BASE_URL}/movies/search?query=${query}`);
    const data = await res.json();

    const grid = document.getElementById("similarSearchGrid");
    grid.innerHTML = "";

    for (const movie of data) {

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <div class="movie-title">${movie.title}</div>
            <div class="movie-info">🆔 ${movie.movieId}</div>
        `;

        // 👇 CLICK → FETCH SIMILAR
        card.onclick = () => loadSimilarMovies(movie.movieId);

        grid.appendChild(card);
    }

}

async function loadSimilarMovies(movieId) {

    try {
        showLoader();
        console.log("Fetching similar for:", movieId);

        const res = await fetch(`${BASE_URL}/recommend/similar/${movieId}`);
        const data = await res.json();

        const grid = document.getElementById("similarMoviesGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;
            
            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to load similar movies");
    }
    finally{
        hideLoader();
    }
}

async function selectMood(mood) {

    try {
        showLoader();
        console.log("Mood selected:", mood);

        const res = await fetch(`${BASE_URL}/recommend/mood/${mood}`);
        const data = await res.json();

        const grid = document.getElementById("moodGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to fetch mood recommendations");
    }
    finally{
        hideLoader();
    }
}

async function getRecommendations() {

    const userId = document.getElementById("userIdInput").value;

    if (!userId) {
        alert("Please enter User ID");
        return;
    }

    try {
        showLoader();
        console.log("Fetching recommendations for:", userId);

        const res = await fetch(`${BASE_URL}/recommend/${userId}`);
        const data = await res.json();

        const grid = document.getElementById("recommendGrid");
        grid.innerHTML = "";

        for (const movie of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(movie.title)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${movie.title}</div>
                <div class="movie-info">🎭 ${movie.genres}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to fetch recommendations");
    }
    finally{
        hideLoader();
    }
}
// window.onload = function () {

//     const savedId = localStorage.getItem("userId");

//     if (savedId && document.getElementById("userIdInput")) {
//         document.getElementById("userIdInput").value = savedId;
//     }
// };
// window.onload = function () {

//     const savedId = localStorage.getItem("userId");

// if (savedId) {

//     if (document.getElementById("userIdInput")) {
//         document.getElementById("userIdInput").value = savedId;
//     }

//     if (document.getElementById("explainUserId")) {
//         document.getElementById("explainUserId").value = savedId;
//     }

// }
// if (window.location.href.includes("rate.html")) {
//     loadMoviesDropdown();
// }
// // const savedId = localStorage.getItem("userId");

// if (savedId && document.getElementById("rateUserId")) {
//     document.getElementById("rateUserId").value = savedId;
// }
// };

async function getExplainableRecommendations() {

    const userId = document.getElementById("explainUserId").value;

    if (!userId) {
        alert("Enter User ID");
        return;
    }

    try {
        showLoader();
        const res = await fetch(`${BASE_URL}/recommend/explain/${userId}`);
        const data = await res.json();

        const grid = document.getElementById("explainGrid");
        grid.innerHTML = "";

        for (const item of data) {

            const imageUrl = `https://via.placeholder.com/300x200?text=${encodeURIComponent(item.movie)}`;

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                <img src="${imageUrl}" />
                <div class="movie-title">${item.movie}</div>
                <div class="movie-info">🧠 ${item.reason}</div>
            `;

            grid.appendChild(card);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to fetch explainable recommendations");
    }
    finally{
        hideLoader();
    }
}

// function setRating(rating) {
//     selectedRating = rating;
//     alert("You selected rating: " + rating);
// }
async function loadMoviesDropdown() {

    const res = await fetch(`${BASE_URL}/movies/all`);
    const data = await res.json();

    const dropdown = document.getElementById("movieSelect");

    for (const movie of data) {
        const option = document.createElement("option");
        option.value = movie.movieId;
        option.text = movie.title;
        dropdown.appendChild(option);
    }
}
let selectedRating = 0;

window.addEventListener("DOMContentLoaded", () => {

    const stars = document.querySelectorAll("#starRating span");
    const ratingText = document.getElementById("ratingText");

    if (!stars.length) return; // important for other pages

    const messages = [
        "",
        "😡 Bad",
        "😕 Okay",
        "🙂 Good",
        "😃 Great",
        "🔥 Excellent"
    ];

    stars.forEach((star, index) => {

        star.addEventListener("mouseover", () => {
            highlightStars(index);
            ratingText.innerText = messages[index + 1];
        });

        star.addEventListener("mouseout", () => {
            highlightStars(selectedRating - 1);
            ratingText.innerText = selectedRating ? messages[selectedRating] : "Select rating";
        });

        star.addEventListener("click", () => {
            selectedRating = index + 1;
            highlightStars(index);
        });

    });

    function highlightStars(index) {
        stars.forEach((star, i) => {
            if (i <= index) {
                star.classList.add("active");
            } else {
                star.classList.remove("active");
            }
        });
    }

});
// async function submitRating() {

//     const userId = localStorage.getItem("userId");
//     const movieId = document.getElementById("movieSelect").value;

//     if (!movieId || selectedRating === 0) {
//         alert("Select movie and rating");
//         return;
//     }

//     try {
//         const res = await fetch(`${BASE_URL}/ratings/add`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 userId: parseInt(userId),
//                 movieId: parseInt(movieId),
//                 rating: selectedRating
//             })
//         });

//         const data = await res.json();

//         alert("✅ Rating submitted successfully!");

//     } catch (err) {
//         console.error(err);
//         alert("Error submitting rating");
//     }
// }



async function submitRating() {

    const userId = document.getElementById("rateUserId").value;
    const movieId = document.getElementById("movieSelect").value;

    if (!userId || !movieId || selectedRating === 0) {
        alert("Fill all fields");
        return;
    }

    const payload = {
        userId: parseInt(userId),
        movieId: parseInt(movieId),
        rating: parseFloat(selectedRating)
    };

    console.log("Sending:", payload); // 🔥 DEBUG

    try {
        const res = await fetch(`${BASE_URL}/ratings/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const err = await res.json();
            console.error(err);
            alert("Error: " + JSON.stringify(err));
            return;
        }

        // alert("✅ Rating submitted successfully!");
        showToast("✅ Rating submitted successfully!")

    } catch (err) {
        console.error(err);
        alert("Error submitting rating");
    }
}

window.addEventListener("DOMContentLoaded", () => {

    const path = window.location.href;

    // ✅ SLIDER SAFE
    const slides = document.querySelectorAll(".slide");
    if (slides.length > 0) {
        let index = 0;

        setInterval(() => {
            slides[index].classList.remove("active");
            index = (index + 1) % slides.length;
            slides[index].classList.add("active");
        }, 3000);
    }

    // ✅ LOAD PAGES
    if (path.includes("trending.html")) {
        loadTrendingMovies();
    }

    if (path.includes("all_movies.html")) {
        loadAllMovies();
    }

    if (path.includes("rate.html")) {
        loadMoviesDropdown();
    }

    // ✅ AUTO FILL USER ID
    const savedId = localStorage.getItem("userId");

    if (savedId) {
        if (document.getElementById("userIdInput")) {
            document.getElementById("userIdInput").value = savedId;
        }

        if (document.getElementById("explainUserId")) {
            document.getElementById("explainUserId").value = savedId;
        }

        if (document.getElementById("rateUserId")) {
            document.getElementById("rateUserId").value = savedId;
        }
    }

});
function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(favs) {
    localStorage.setItem("favorites", JSON.stringify(favs));
}

function toggleFavorite(title, poster, genres) {

    let favs = getFavorites();

    const exists = favs.find(m => m.title === title);

    if (exists) {
        favs = favs.filter(m => m.title !== title);
        showToast("Removed from favorites", "error");
    } else {
        favs.push({ title, poster, genres });
        showToast("Added to favorites");
    }

    saveFavorites(favs);
}
function loadFavorites() {

    const grid = document.getElementById("favoritesGrid");
    if (!grid) return;

    const favs = getFavorites();
    grid.innerHTML = "";

    favs.forEach(movie => {

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.poster}" />
            <div class="movie-title">${movie.title}</div>
            <div class="movie-info">🎭 ${movie.genres}</div>
        `;

        grid.appendChild(card);
    });
}