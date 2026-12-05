// ===== JAVASCRIPT 1: PLAYLIST DATA & RENDERING =====
const songs = [
  { title:"Calm Down", artist:"Rema", genre:"Afrobeat", likes:0 },
  { title:"Essence", artist:"Wizkid ft. Tems", genre:"Afrobeat", likes:0 },
  { title:"Blinding Lights", artist:"The Weeknd", genre:"R&B", likes:0 },
  { title:"Someone You Loved", artist:"Lewis Capaldi", genre:"R&B", likes:0 },
  { title:"Way Maker", artist:"Sinach", genre:"Gospel", likes:0 },
  { title:"God's Plan", artist:"Drake", genre:"Hip-Hop", likes:0 },
];
let currentFilter = "all";
const songList = document.getElementById("songList");

function renderSongs(){
  const filtered = songs.filter(s => {
    return currentFilter === "all" || s.genre === currentFilter;
  });
  songList.innerHTML = filtered.map(s => `
    <div class="song"><div><b>${s.title}</b><br><small>${s.artist} • ${s.genre}</small></div>
    <button class="like-btn ${s.likes>0?'liked':''}" onclick="likeSong(${songs.indexOf(s)})">❤️ ${s.likes}</button></div>
  `).join("") || "<p>No songs found.</p>";
  document.getElementById("songCount").textContent = filtered.length;
  document.getElementById("totalLikes").textContent = songs.reduce((a,b)=>a+b.likes,0);
}
function likeSong(index){ songs[index].likes++; renderSongs(); }

// ===== JAVASCRIPT 2: FILTER & SEARCH EVENTS =====
document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderSongs();
  });
});
// ===== JAVASCRIPT 3: INSTRUMENTS, THEME & QUIZ =====
const instruments = {
  piano:"🎹 Piano: Has 88 keys. Great for learning chords and melody. My favourite for slow songs.",
  guitar:"🎸 Guitar: Has 6 strings. Used in Afrobeat, Pop and Rock. Perfect for playing with friends.",
  drums:"🥁 Drums: Keeps the rhythm and beat. Drums make you want to dance!",
  voice:"🎤 Voice: The most natural instrument. Singing is free and anyone can do it."
};
function showInstrument(key){ document.getElementById("instrumentInfo").textContent = instruments[key]; }

document.getElementById("themeBtn").addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

let score = 0, answered = 0;
function checkAnswer(btn, isCorrect){
  if(btn.parentElement.dataset.done) return;
  btn.parentElement.dataset.done = "yes";
  answered++;
  if(isCorrect){ score++; btn.style.background="#c6f6c6"; } else { btn.style.background="#ffc9c9"; }
  document.getElementById("quizResult").innerHTML = `<b>Score: ${score} / 3</b> ${answered===3 ? " - Well done! 🎉" : ""}`;
}
function resetQuiz(){
  score=0;
  answered=0;
  document.querySelectorAll(".quiz-q").forEach(q=>{
    q.dataset.done="";
    q.querySelectorAll("button").forEach(b=>b.style.background="");
  });
  document.getElementById("quizResult").innerHTML="<b>Score: 0 / 3</b>";
}

renderSongs();
