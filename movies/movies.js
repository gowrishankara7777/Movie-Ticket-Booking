// ---------- Login check ----------
const isLoggedIn = sessionStorage.getItem("isLoggedIn");
const mobileNumber = sessionStorage.getItem("mobileNumber");

if (isLoggedIn !== "true") {
  window.location.href = "../index.html";
}

document.getElementById("userMobile").textContent = mobileNumber || "";

// ---------- Logout ----------
document.getElementById("logoutBtn").addEventListener("click", function () {
  sessionStorage.clear();
  window.location.href = "../index.html";
});

// ---------- Movie data (Telugu + Hindi + English) ----------
// image = file inside movies/images/  (emoji + color are used if image is missing)
const movies = [
  // ----- Telugu -----
  {
    id: 1,
    title: "Pushpa 2: The Rule",
    language: "Telugu",
    duration: "3h 20m",
    rating: 8.0,
    genre: ["Action", "Drama"],
    mood: ["Mass action", "Thrill"], // first = best fit
    audience: ["Friends", "Solo"], // who it suits
    image: "images/pushpa2.jpg",
    emoji: "🪓",
    color: "linear-gradient(135deg, #cb2d3e, #ef473a)",
  },
  {
    id: 2,
    title: "RRR",
    language: "Telugu",
    duration: "3h 07m",
    rating: 8.8,
    genre: ["Action", "Drama"],
    mood: ["Mass action", "Emotional"], // first = best fit
    audience: ["Friends", "Family", "Solo"], // who it suits
    image: "images/rrr.jpg",
    emoji: "🔥",
    color: "linear-gradient(135deg, #f7971e, #ffd200)",
  },
  {
    id: 3,
    title: "Baahubali 2: The Conclusion",
    language: "Telugu",
    duration: "2h 47m",
    rating: 8.2,
    genre: ["Action", "Epic"],
    mood: ["Mass action", "Emotional"], // first = best fit
    audience: ["Family", "Friends", "Solo"], // who it suits
    image: "images/baahubali2.jpg",
    emoji: "⚔️",
    color: "linear-gradient(135deg, #134e5e, #71b280)",
  },
  {
    id: 4,
    title: "Kalki 2898 AD",
    language: "Telugu",
    duration: "3h 01m",
    rating: 7.6,
    genre: ["Sci-Fi", "Action"],
    mood: ["Mind-bending", "Mass action"], // first = best fit
    audience: ["Friends", "Family", "Solo"], // who it suits
    image: "images/kalki.jpg",
    emoji: "🚀",
    color: "linear-gradient(135deg, #1e3c72, #2a5298)",
  },
  {
    id: 5,
    title: "Salaar: Part 1 - Ceasefire",
    language: "Telugu",
    duration: "2h 55m",
    rating: 6.5,
    genre: ["Action", "Thriller"],
    mood: ["Mass action", "Thrill"], // first = best fit
    audience: ["Friends", "Solo"], // who it suits
    image: "images/salaar.jpg",
    emoji: "💥",
    color: "linear-gradient(135deg, #232526, #414345)",
  },
  {
    id: 6,
    title: "Devara: Part 1",
    language: "Telugu",
    duration: "2h 57m",
    rating: 6.7,
    genre: ["Action", "Drama"],
    mood: ["Mass action", "Thrill"], // first = best fit
    audience: ["Friends", "Solo"], // who it suits
    image: "images/devara.jpg",
    emoji: "🌊",
    color: "linear-gradient(135deg, #0f2027, #2c5364)",
  },
  {
    id: 7,
    title: "HanuMan",
    language: "Telugu",
    duration: "2h 38m",
    rating: 7.9,
    genre: ["Superhero", "Fantasy"],
    mood: ["Mass action", "Laugh"], // first = best fit
    audience: ["Family", "Friends"], // who it suits
    image: "images/hanuman.jpg",
    emoji: "🐒",
    color: "linear-gradient(135deg, #8e2de2, #4a00e0)",
  },
  {
    id: 8,
    title: "Lucky Baskhar",
    language: "Telugu",
    duration: "2h 28m",
    rating: 8.1,
    genre: ["Crime", "Drama"],
    mood: ["Thrill", "Emotional"], // first = best fit
    audience: ["Solo", "Family", "Friends"], // who it suits
    image: "images/lucky-baskhar.jpg",
    emoji: "💰",
    color: "linear-gradient(135deg, #614385, #516395)",
  },

  // ----- Hindi -----
  {
    id: 9,
    title: "Jawan",
    language: "Hindi",
    duration: "2h 49m",
    rating: 7.0,
    genre: ["Action", "Thriller"],
    mood: ["Mass action", "Thrill"], // first = best fit
    audience: ["Friends", "Solo"], // who it suits
    image: "images/jawan.jpg",
    emoji: "🎭",
    color: "linear-gradient(135deg, #232526, #8e2de2)",
  },
  {
    id: 10,
    title: "Pathaan",
    language: "Hindi",
    duration: "2h 26m",
    rating: 5.9,
    genre: ["Action", "Spy"],
    mood: ["Mass action", "Thrill"], // first = best fit
    audience: ["Friends", "Date", "Solo"], // who it suits
    image: "images/pathaan.jpg",
    emoji: "🕵️",
    color: "linear-gradient(135deg, #cb2d3e, #ef473a)",
  },
  {
    id: 11,
    title: "Animal",
    language: "Hindi",
    duration: "3h 21m",
    rating: 6.3,
    genre: ["Crime", "Action"],
    mood: ["Mass action", "Emotional", "Thrill"], // first = best fit
    audience: ["Solo", "Friends"], // who it suits
    image: "images/animal.jpg",
    emoji: "🐺",
    color: "linear-gradient(135deg, #373b44, #bd3f32)",
  },
  {
    id: 12,
    title: "Stree 2",
    language: "Hindi",
    duration: "2h 27m",
    rating: 7.5,
    genre: ["Horror", "Comedy"],
    mood: ["Laugh", "Thrill"], // first = best fit
    audience: ["Friends", "Date"], // who it suits
    image: "images/stree2.jpg",
    emoji: "👻",
    color: "linear-gradient(135deg, #614385, #516395)",
  },
  {
    id: 13,
    title: "3 Idiots",
    language: "Hindi",
    duration: "2h 50m",
    rating: 8.4,
    genre: ["Comedy", "Drama"],
    mood: ["Laugh", "Emotional"], // first = best fit
    audience: ["Friends", "Family", "Solo", "Date"], // who it suits
    image: "images/3-idiots.jpg",
    emoji: "🎓",
    color: "linear-gradient(135deg, #f7971e, #ffd200)",
  },
  {
    id: 14,
    title: "Dangal",
    language: "Hindi",
    duration: "2h 41m",
    rating: 8.3,
    genre: ["Sports", "Biopic"],
    mood: ["Emotional", "Mass action"], // first = best fit
    audience: ["Family", "Solo", "Friends"], // who it suits
    image: "images/dangal.jpg",
    emoji: "🤼",
    color: "linear-gradient(135deg, #134e5e, #71b280)",
  },
  {
    id: 15,
    title: "Chhaava",
    language: "Hindi",
    duration: "2h 41m",
    rating: 7.3,
    genre: ["Historical", "Action"],
    mood: ["Emotional", "Mass action"], // first = best fit
    audience: ["Solo", "Family", "Friends"], // who it suits
    image: "images/chhaava.jpg",
    emoji: "🛡️",
    color: "linear-gradient(135deg, #b24592, #f15f79)",
  },
  {
    id: 16,
    title: "Bajrangi Bhaijaan",
    language: "Hindi",
    duration: "2h 43m",
    rating: 8.1,
    genre: ["Drama", "Comedy"],
    mood: ["Emotional", "Laugh"], // first = best fit
    audience: ["Family", "Solo", "Date"], // who it suits
    image: "images/bajrangi-bhaijaan.jpg",
    emoji: "🙏",
    color: "linear-gradient(135deg, #1cb5e0, #000046)",
  },

  // ----- English -----
  {
    id: 17,
    title: "Inception",
    language: "English",
    duration: "2h 28m",
    rating: 8.8,
    genre: ["Sci-Fi", "Thriller"],
    mood: ["Mind-bending", "Thrill"], // first = best fit
    audience: ["Solo", "Friends", "Date"], // who it suits
    image: "images/inception.jpg",
    emoji: "🌀",
    color: "linear-gradient(135deg, #373b44, #4286f4)",
  },
  {
    id: 18,
    title: "Interstellar",
    language: "English",
    duration: "2h 49m",
    rating: 8.7,
    genre: ["Sci-Fi", "Drama"],
    mood: ["Mind-bending", "Emotional"], // first = best fit
    audience: ["Solo", "Date", "Family"], // who it suits
    image: "images/interstellar.jpg",
    emoji: "🪐",
    color: "linear-gradient(135deg, #0f0c29, #302b63)",
  },
  {
    id: 19,
    title: "The Dark Knight",
    language: "English",
    duration: "2h 32m",
    rating: 9.0,
    genre: ["Action", "Crime"],
    mood: ["Thrill", "Mass action"], // first = best fit
    audience: ["Solo", "Friends"], // who it suits
    image: "images/dark-knight.jpg",
    emoji: "🦇",
    color: "linear-gradient(135deg, #141e30, #243b55)",
  },
  {
    id: 20,
    title: "Avengers: Endgame",
    language: "English",
    duration: "3h 01m",
    rating: 8.4,
    genre: ["Superhero", "Sci-Fi"],
    mood: ["Mass action", "Emotional"], // first = best fit
    audience: ["Friends", "Family", "Solo"], // who it suits
    image: "images/endgame.jpg",
    emoji: "🦸",
    color: "linear-gradient(135deg, #7b4397, #dc2430)",
  },
  {
    id: 21,
    title: "Oppenheimer",
    language: "English",
    duration: "3h 00m",
    rating: 8.3,
    genre: ["Biopic", "Drama"],
    mood: ["Mind-bending", "Thrill"], // first = best fit
    audience: ["Solo", "Friends"], // who it suits
    image: "images/oppenheimer.jpg",
    emoji: "💣",
    color: "linear-gradient(135deg, #b24592, #f15f79)",
  },
  {
    id: 22,
    title: "Dune: Part Two",
    language: "English",
    duration: "2h 46m",
    rating: 8.5,
    genre: ["Sci-Fi", "Epic"],
    mood: ["Mass action", "Mind-bending"], // first = best fit
    audience: ["Solo", "Friends", "Date"], // who it suits
    image: "images/dune2.jpg",
    emoji: "🏜️",
    color: "linear-gradient(135deg, #c79081, #dfa579)",
  },
  {
    id: 23,
    title: "Avatar: The Way of Water",
    language: "English",
    duration: "3h 12m",
    rating: 7.6,
    genre: ["Sci-Fi", "Adventure"],
    mood: ["Emotional", "Mass action"], // first = best fit
    audience: ["Family", "Date", "Friends"], // who it suits
    image: "images/avatar2.jpg",
    emoji: "🌊",
    color: "linear-gradient(135deg, #1cb5e0, #000046)",
  },
  {
    id: 24,
    title: "Deadpool & Wolverine",
    language: "English",
    duration: "2h 08m",
    rating: 7.6,
    genre: ["Action", "Comedy"],
    mood: ["Laugh", "Mass action"], // first = best fit
    audience: ["Friends", "Solo"], // who it suits
    image: "images/deadpool-wolverine.jpg",
    emoji: "😂",
    color: "linear-gradient(135deg, #cb2d3e, #ffc93c)",
  },
];

// ---------- Languages shown as buttons ----------
const languages = ["Telugu", "Hindi", "English"];
let selectedLanguage = "Telugu"; // default tab

// ---------- Elements ----------
const movieGrid = document.getElementById("movieGrid");
const languageFilters = document.getElementById("languageFilters");
const noResults = document.getElementById("noResults");

// ---------- Build one poster (tries several image extensions) ----------
function createPoster(movie) {
  const poster = document.createElement("div");
  poster.className = "poster";
  poster.style.background = movie.color;
  poster.textContent = movie.emoji;

  const tag = document.createElement("span");
  tag.className = "lang-tag";
  tag.textContent = movie.language;
  poster.appendChild(tag);

  // "images/rrr.jpg" -> "images/rrr"
  const basePath = movie.image.replace(/\.[^.]+$/, "");
  const extensions = [".jpg", ".png", ".webp", ".jpeg"];
  let attempt = 0;

  const img = document.createElement("img");
  img.alt = movie.title + " poster";
  img.loading = "lazy";

  img.addEventListener("error", function () {
    attempt++;
    if (attempt < extensions.length) {
      img.src = basePath + extensions[attempt];
    } else {
      img.remove(); // no image found, so the emoji fallback shows
    }
  });

  img.src = basePath + extensions[0];
  poster.appendChild(img);
  return poster;
}

// ---------- Show movies ----------
function showMovies(list) {
  movieGrid.innerHTML = "";

  if (list.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  list.forEach(function (movie) {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.appendChild(createPoster(movie));

    const info = document.createElement("div");
    info.className = "movie-info";
    info.innerHTML = `
      <h3>${movie.title}</h3>
      <p class="meta">
        ${movie.language}<br />
        ${movie.duration}<br />
        <span class="rating">⭐ ${movie.rating}/10</span>
      </p>
      <button class="book-btn" data-id="${movie.id}">Book Now</button>
    `;

    card.appendChild(info);
    movieGrid.appendChild(card);
  });
}

// ---------- Filter by language ----------
function applyFilter() {
  const filtered = movies.filter(function (movie) {
    return movie.language === selectedLanguage;
  });

  showMovies(filtered);
}

// ---------- Language buttons ----------
function createFilters() {
  languages.forEach(function (language) {
    const btn = document.createElement("button");
    btn.className =
      "filter-btn" + (language === selectedLanguage ? " active" : "");
    btn.textContent = language;

    btn.addEventListener("click", function () {
      languageFilters.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      selectedLanguage = language;
      applyFilter();
    });

    languageFilters.appendChild(btn);
  });
}

// ---------- Select a movie ----------
function goToTheatres(movieId) {
  const selectedMovie = movies.find(function (movie) {
    return movie.id === movieId;
  });

  // Save selected movie for the theatre selection page
  sessionStorage.setItem("selectedMovie", JSON.stringify(selectedMovie));

  // Clear any previous show choice
  sessionStorage.removeItem("selectedShow");

  // Go to theatre selection
  window.location.href = "../theatres/theatres.html";
}

movieGrid.addEventListener("click", function (event) {
  if (!event.target.classList.contains("book-btn")) return;
  goToTheatres(Number(event.target.dataset.id));
});

// =====================================================
//  "Can't decide? Pick for me"  (mood-based movie finder)
// =====================================================
const SHORT_LIMIT_MINUTES = 150; // "under 2.5 hours"

const pickQuestions = [
  {
    key: "mood",
    title: "What's your mood?",
    options: [
      { value: "Laugh", label: "😂 Laugh" },
      { value: "Thrill", label: "😱 Thrill" },
      { value: "Emotional", label: "🥹 Emotional" },
      { value: "Mass action", label: "💥 Mass action" },
      { value: "Mind-bending", label: "🌀 Mind-bending" },
    ],
  },
  {
    key: "time",
    title: "How much time do you have?",
    options: [
      { value: "short", label: "⏱️ Under 2.5 hours" },
      { value: "any", label: "♾️ No limit" },
    ],
  },
  {
    key: "group",
    title: "Who's coming?",
    options: [
      { value: "Solo", label: "🧍 Solo" },
      { value: "Friends", label: "👯 Friends" },
      { value: "Family", label: "👨‍👩‍👧 Family" },
      { value: "Date", label: "💑 Date" },
    ],
  },
];

const groupPhrase = {
  Solo: "suits a solo watch",
  Friends: "suits a night out with friends",
  Family: "suits a family outing",
  Date: "suits a date night",
};

// "3h 20m" -> 200
function durationToMinutes(text) {
  const h = text.match(/(\d+)\s*h/);
  const m = text.match(/(\d+)\s*m/);
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
}

// "a, b and c"
function joinWithAnd(parts) {
  if (parts.length <= 1) return parts.join("");
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

// Score one movie against the answers and explain why.
function scoreMovie(movie, answers) {
  let score = 0;
  const good = [];
  let overTimeNote = "";

  // Mood: best fit (first in the list) counts more than a secondary mood
  const moodIndex = movie.mood.indexOf(answers.mood);
  if (moodIndex === 0) {
    score += 50;
    good.push("matches your mood");
  } else if (moodIndex > 0) {
    score += 30;
    good.push("partly matches your mood");
  }

  // Time available
  if (answers.time === "short") {
    if (durationToMinutes(movie.duration) <= SHORT_LIMIT_MINUTES) {
      score += 20;
      good.push("fits in under 2.5 hours");
    } else {
      score -= 25;
      overTimeNote = "runs a little over 2.5 hours (" + movie.duration + ")";
    }
  }

  // Who's coming
  if (movie.audience.includes(answers.group)) {
    score += 15;
    good.push(groupPhrase[answers.group]);
  } else if (answers.group === "Family") {
    score -= 15; // not a family pick
  }

  // Rating is a tie-breaker that also nudges good films upward
  score += movie.rating * 1.5;
  if (movie.rating >= 8 && good.length < 3) {
    good.push("is rated " + movie.rating + "/10");
  }

  // Build the short reason sentence
  let reason = good.length
    ? joinWithAnd(good)
    : "a solid pick, rated " + movie.rating + "/10";
  reason = reason.charAt(0).toUpperCase() + reason.slice(1);
  if (overTimeNote) reason += ", though it " + overTimeNote;
  reason += ".";

  return { movie: movie, score: score, reason: reason };
}

// Top 3 matches across the whole movie list
function getTopPicks(answers) {
  return movies
    .map(function (movie) {
      return scoreMovie(movie, answers);
    })
    .sort(function (a, b) {
      return b.score - a.score || b.movie.rating - a.movie.rating;
    })
    .slice(0, 3);
}

// ---------- Popup ----------
const pickOverlay = document.getElementById("pickOverlay");
const pickBody = document.getElementById("pickBody");
const pickOpenBtn = document.getElementById("pickOpenBtn");
const pickCloseBtn = document.getElementById("pickCloseBtn");

let pickStep = 0;
let pickAnswers = {};

function openPick() {
  pickStep = 0;
  pickAnswers = {};
  renderPickStep();
  pickOverlay.hidden = false;
  document.body.classList.add("modal-open");
  pickCloseBtn.focus();
}

function closePick() {
  pickOverlay.hidden = true;
  document.body.classList.remove("modal-open");
  pickOpenBtn.focus();
}

function renderPickStep() {
  const q = pickQuestions[pickStep];
  pickBody.innerHTML = `
    <p class="pick-progress">Question ${pickStep + 1} of ${pickQuestions.length}</p>
    <div class="pick-dots">
      ${pickQuestions
        .map(function (_, i) {
          return `<span class="${i <= pickStep ? "on" : ""}"></span>`;
        })
        .join("")}
    </div>
    <h3 id="pickTitle">${q.title}</h3>
    <div class="pick-options">
      ${q.options
        .map(function (o) {
          const selected = pickAnswers[q.key] === o.value ? " selected" : "";
          return `<button type="button" class="pick-option${selected}" data-value="${o.value}">${o.label}</button>`;
        })
        .join("")}
    </div>
    ${pickStep > 0 ? '<button type="button" class="pick-link" id="pickBackBtn">← Back</button>' : ""}
  `;
}

function renderPickResults() {
  const picks = getTopPicks(pickAnswers);
  const timeText =
    pickAnswers.time === "short" ? "under 2.5 hours" : "no time limit";

  pickBody.innerHTML = `
    <h3 id="pickTitle">Your top 3 picks</h3>
    <p class="pick-summary">${pickAnswers.mood} · ${timeText} · ${pickAnswers.group}</p>
    <div class="pick-results" id="pickResults"></div>
    <div class="pick-footer">
      <button type="button" class="pick-link" id="pickRestartBtn">↺ Start over</button>
    </div>
  `;

  const list = document.getElementById("pickResults");

  picks.forEach(function (pick, index) {
    const m = pick.movie;
    const row = document.createElement("div");
    row.className = "pick-card";

    const rank = document.createElement("div");
    rank.className = "pick-rank";
    rank.textContent = "#" + (index + 1);

    const thumb = document.createElement("div");
    thumb.className = "pick-thumb";
    thumb.appendChild(createPoster(m));

    const info = document.createElement("div");
    info.className = "pick-info";
    info.innerHTML = `
      <h4>${m.title}</h4>
      <p class="pick-meta">${m.language} · ${m.duration} · <span class="rating">⭐ ${m.rating}/10</span></p>
      <p class="pick-genres">${m.genre.join(" · ")}</p>
      <p class="pick-reason">${pick.reason}</p>
      <button type="button" class="book-btn pick-book" data-id="${m.id}">Book Now</button>
    `;

    row.appendChild(rank);
    row.appendChild(thumb);
    row.appendChild(info);
    list.appendChild(row);
  });

  pickBody.scrollTop = 0;
}

// Clicks inside the popup (options, back, restart, book)
pickBody.addEventListener("click", function (event) {
  const option = event.target.closest(".pick-option");
  if (option) {
    pickAnswers[pickQuestions[pickStep].key] = option.dataset.value;
    if (pickStep < pickQuestions.length - 1) {
      pickStep++;
      renderPickStep();
    } else {
      renderPickResults();
    }
    return;
  }

  if (event.target.id === "pickBackBtn") {
    pickStep--;
    renderPickStep();
    return;
  }

  if (event.target.id === "pickRestartBtn") {
    pickStep = 0;
    pickAnswers = {};
    renderPickStep();
    return;
  }

  const bookBtn = event.target.closest(".pick-book");
  if (bookBtn) {
    goToTheatres(Number(bookBtn.dataset.id));
  }
});

pickOpenBtn.addEventListener("click", openPick);
pickCloseBtn.addEventListener("click", closePick);

// Click on the dark backdrop closes it
pickOverlay.addEventListener("click", function (event) {
  if (event.target === pickOverlay) closePick();
});

// Esc closes it
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !pickOverlay.hidden) closePick();
});

// ---------- Start ----------
createFilters();
applyFilter();
