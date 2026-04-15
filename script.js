// =========================
// 🌟 ANIME THEME ENGINE (IMAGE ONLY - CLEAN VERSION)
// =========================

const themes = [
    {
        name: "bakugo",
        bgImage: "./assets/image/bakugo.png",
        accent: "#ff6a00",
        glow: "rgba(255, 106, 0, 0.7)"
    },
    {
        name: "gojo",
        bgImage: "./assets/image/gojo.png",
        accent: "#00d4ff",
        glow: "rgba(0, 212, 255, 0.7)"
    },
    {
        name: "luffy",
        bgImage: "./assets/image/luffy.png",
        accent: "#ff3c3c",
        glow: "rgba(255, 60, 60, 0.7)"
    }
];

let currentTheme = 0;

// =========================
// INIT
// =========================

document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
});

// =========================
// THEME SWITCH
// =========================

function changeTheme() {
    currentTheme = (currentTheme + 1) % themes.length;
    applyTheme();
}

// =========================
// APPLY THEME (IMAGE ONLY)
// =========================

function applyTheme() {

    const theme = themes[currentTheme];

    document.body.style.backgroundImage = `url(${theme.bgImage})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    document.documentElement.style.setProperty('--accent-color', theme.accent);
    document.documentElement.style.setProperty('--glow-color', theme.glow);
}

// =========================
// MOOD FUNCTION (UNCHANGED - SAFE)
// =========================

function getMood(mood) {

    document.getElementById("loader").style.display = "block";
    document.getElementById("result").innerHTML = "";

    fetch(`http://localhost:5000/recommend/${mood}`)
        .then(res => {
            if (!res.ok) throw new Error("Backend error");
            return res.json();
        })
        .then(data => {

            document.getElementById("loader").style.display = "none";
            document.querySelector(".main-box").style.display = "none";

            let html = `
                <button onclick="goBack()" class="back-btn">⬅ Back</button>
                <h2>${mood.toUpperCase()}</h2>
            `;

            html += "<div class='card'><h3>🎵 Songs</h3>";
            (data.songs || []).forEach(l =>
                html += `<a href="${l}" target="_blank">▶ Play</a>`
            );
            html += "</div>";

            html += "<div class='card'><h3>🎥 Videos</h3>";
            (data.videos || []).forEach(l =>
                html += `<a href="${l}" target="_blank">▶ Watch</a>`
            );
            html += "</div>";

            html += "<div class='card'><h3>💬 Quotes</h3>";
            (data.quotes || []).forEach(q =>
                html += `<p>"${q}"</p>`
            );
            html += "</div>";

            document.getElementById("result").innerHTML = html;
            document.getElementById("result").style.display = "block";
        })
        .catch(err => {
            console.log(err);

            document.getElementById("loader").style.display = "none";
            document.getElementById("result").innerHTML =
                "<p style='color:red'>Error loading mood data</p>";
        });
}

// =========================
// BACK BUTTON
// =========================

function goBack() {
    document.getElementById("result").style.display = "none";
    document.querySelector(".main-box").style.display = "block";
}