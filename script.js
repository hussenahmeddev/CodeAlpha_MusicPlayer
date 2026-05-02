const audio = document.getElementById("audio");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistUI = document.getElementById("playlist");

/* SONG LIST */
const songs = [
  {
    name: "Song 1",
    file: "songs1.mp3",
    cover: "coverimage1.png",
  },
  {
    name: "Song 2",
    file: "songs2.mp3",
    cover: "coverimage2.png",
  },
];

let currentSong = 0;

/* LOAD SONG */
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.name;
  audio.src = song.file;
  cover.src = song.cover;
}

loadSong(currentSong);

/* PLAY / PAUSE */
function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

/* NEXT */
function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
}

/* PREVIOUS */
function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
}

/* PROGRESS UPDATE */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

/* SEEK */
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* VOLUME */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* PLAYLIST UI */
songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.name;
  li.onclick = () => {
    currentSong = index;
    loadSong(currentSong);
    audio.play();
  };
  playlistUI.appendChild(li);
});
