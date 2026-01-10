/* ================= SONG DATA ================= */
const songs = [
  { title: "Middle of the Night", artist: "Elley Duhé", src: "songs/song1.mp3", cover: "images/cover1.jpg" },
  { title: "Stan", artist: "Eminem, Dido", src: "songs/song2.mp3", cover: "images/cover2.jpg" },
  { title: "I Wanna Be Yours", artist: "Arctic Monkeys", src: "songs/song3.mp3", cover: "images/cover3.jpg" },
  { title: "Right Now (Na Na Na)", artist: "Akon", src: "songs/song4.mp3", cover: "images/cover4.jpg" },
  { title: "Heat Waves", artist: "Glass Animal", src: "songs/song5.mp3", cover: "images/cover5.jpg" }
  
];/* ================= AUTH LOGIC ================= */
const authPage = document.getElementById("authPage");
const app = document.getElementById("app");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logout");
const authBtn = document.getElementById("authBtn");
const toggleAuth = document.getElementById("toggleAuth");
const authTitle = document.getElementById("authTitle");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

let isLogin = true;

/* Show Login */
loginBtn.onclick = () => {
  authPage.classList.remove("hidden");
  app.classList.add("hidden");
  isLogin = true;
  authTitle.textContent = "Login";
  authBtn.textContent = "Login";
  toggleAuth.textContent = "Don't have an account? Sign Up";
};

/* Show Signup */
signupBtn.onclick = () => {
  authPage.classList.remove("hidden");
  app.classList.add("hidden");
  isLogin = false;
  authTitle.textContent = "Sign Up";
  authBtn.textContent = "Sign Up";
  toggleAuth.textContent = "Already have an account? Login";
};

/* Toggle Login / Signup */
toggleAuth.onclick = () => {
  isLogin = !isLogin;
  authTitle.textContent = isLogin ? "Login" : "Sign Up";
  authBtn.textContent = authTitle.textContent;
  toggleAuth.textContent = isLogin
    ? "Don't have an account? Sign Up"
    : "Already have an account? Login";
};

/* Submit Login / Signup */
authBtn.onclick = () => {
  const user = usernameInput.value.trim();
  const pass = passwordInput.value.trim();

  if (!user || !pass) {
    alert("Please fill all fields");
    return;
  }

  if (!isLogin) {
    localStorage.setItem("user", JSON.stringify({ user, pass }));
  } else {
    const saved = JSON.parse(localStorage.getItem("user"));
    if (!saved || saved.user !== user || saved.pass !== pass) {
      alert("Invalid credentials");
      return;
    }
  }

  localStorage.setItem("loggedIn", "true");

  authPage.classList.add("hidden");
  app.classList.remove("hidden");

  loginBtn.classList.add("hidden");
  signupBtn.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
};

/* Logout */
logoutBtn.onclick = () => {
  localStorage.removeItem("loggedIn");
  location.reload();
};

/* Auto Login Check */
if (localStorage.getItem("loggedIn") === "true") {
  authPage.classList.add("hidden");
  app.classList.remove("hidden");
  loginBtn.classList.add("hidden");
  signupBtn.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
} else {
  authPage.classList.remove("hidden");
  app.classList.add("hidden");
}


/* ================= ELEMENTS ================= */
const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const likeBtn = document.getElementById("like");
const addToPlaylistBtn = document.getElementById("addToPlaylist");
const volume = document.getElementById("volume");

const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");

const songGrid = document.getElementById("songGrid");
const searchInput = document.getElementById("search");
const likedSongsBtn = document.getElementById("likedSongsBtn");
const playlistList = document.getElementById("playlistList");
const createPlaylistBtn = document.getElementById("createPlaylistBtn");

/* ================= STATE ================= */
let index = 0;
let isPlaying = false;
let shuffle = false;
let repeatMode = "off";
let likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];
let playlists = JSON.parse(localStorage.getItem("playlists")) || {};

/* ================= LOAD SONG ================= */
function loadSong(i) {
  const s = songs[i];
  title.textContent = s.title;
  artist.textContent = s.artist;
  cover.src = s.cover;
  audio.src = s.src;
  updateLikeUI();
}
loadSong(index);

/* ================= PLAYER CONTROLS ================= */
playBtn.onclick = () => {
  isPlaying ? audio.pause() : audio.play();
  playBtn.textContent = isPlaying ? "▶" : "⏸";
  isPlaying = !isPlaying;
};

prevBtn.onclick = () => {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
};

nextBtn.onclick = () => {
  index = shuffle
    ? Math.floor(Math.random() * songs.length)
    : (index + 1) % songs.length;
  loadSong(index);
  audio.play();
};

volume.oninput = () => audio.volume = volume.value;

/* ================= SHUFFLE / REPEAT ================= */
shuffleBtn.onclick = () => {
  shuffle = !shuffle;
  shuffleBtn.style.color = shuffle ? "#1db954" : "white";
};

repeatBtn.onclick = () => {
  repeatMode = repeatMode === "off" ? "one" : repeatMode === "one" ? "all" : "off";
  repeatBtn.textContent = repeatMode === "one" ? "🔂" : "🔁";
};

audio.onended = () => {
  if (repeatMode === "one") audio.play();
  else if (repeatMode === "all") nextBtn.click();
};

/* ================= PROGRESS ================= */
audio.ontimeupdate = () => {
  if (!audio.duration) return;
  progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
};

progressContainer.onclick = e => {
  audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration;
};

function formatTime(t) {
  return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
}

/* ================= LIKE ================= */
function updateLikeUI() {
  const liked = likedSongs.includes(songs[index].title);
  likeBtn.textContent = liked ? "♥" : "♡";
  likeBtn.classList.toggle("liked", liked);
}

likeBtn.onclick = () => {
  const song = songs[index].title;
  likedSongs = likedSongs.includes(song)
    ? likedSongs.filter(s => s !== song)
    : [...likedSongs, song];

  localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
  updateLikeUI();
};

/* ================= SONG GRID ================= */
function renderSongs(list) {
  songGrid.innerHTML = "";
  list.forEach((song, i) => {
    const card = document.createElement("div");
    card.className = "song-card";
    card.innerHTML = `
      <img src="${song.cover}">
      <p>${song.title}</p>
      <span>${song.artist}</span>
    `;
    card.onclick = () => {
      index = songs.indexOf(song);
      loadSong(index);
      audio.play();
      isPlaying = true;
      playBtn.textContent = "⏸";
    };
    songGrid.appendChild(card);
  });
}
renderSongs(songs);

/* ================= SEARCH ================= */
searchInput.oninput = () => {
  const q = searchInput.value.toLowerCase();
  renderSongs(songs.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.artist.toLowerCase().includes(q)
  ));
};

/* ================= LIKED SONGS ================= */
likedSongsBtn.onclick = () => {
  renderSongs(songs.filter(s => likedSongs.includes(s.title)));
};

/* ================= PLAYLISTS ================= */
function renderPlaylists() {
  playlistList.innerHTML = "";

  Object.keys(playlists).forEach(name => {
    const li = document.createElement("li");
    li.className = "playlist-item";

    const title = document.createElement("span");
    title.textContent = name;
    title.onclick = () => renderSongs(playlists[name]);

    const del = document.createElement("span");
    del.textContent = "🗑";
    del.className = "delete-playlist";

    del.onclick = (e) => {
      e.stopPropagation();
      if (confirm(`Delete playlist "${name}"?`)) {
        delete playlists[name];
        localStorage.setItem("playlists", JSON.stringify(playlists));
        renderPlaylists();
        renderSongs(songs); // back to front page
      }
    };

    li.appendChild(title);
    li.appendChild(del);
    playlistList.appendChild(li);
  });
}

renderPlaylists();

createPlaylistBtn.onclick = () => {
  const name = prompt("Playlist name:");
  if (!name || playlists[name]) return;
  playlists[name] = [];
  localStorage.setItem("playlists", JSON.stringify(playlists));
  renderPlaylists();
};

addToPlaylistBtn.onclick = () => {
  const names = Object.keys(playlists);
  if (!names.length) return alert("Create a playlist first");
  const name = prompt("Add to which playlist?\n" + names.join("\n"));
  if (!playlists[name]) return;
  playlists[name].push(songs[index]);
  localStorage.setItem("playlists", JSON.stringify(playlists));
};
