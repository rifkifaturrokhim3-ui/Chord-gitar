const chordList = document.getElementById('chordList');
let chords = [];

// Ganti URL ini dengan API chord kamu
const API_URL = 'https://mocki.io/v1/5e7b7b3e-0c57-4d36-8d34-5c4a1c4a0d5d';

async function fetchChords() {
  try {
    const response = await fetch(API_URL);
    chords = await response.json();
    renderChords(chords);
  } catch (err) {
    chordList.innerHTML = `<p style="color:red;">Gagal mengambil data chord.</p>`;
    console.error(err);
  }
}

// render semua chord
function renderChords(list) {
  chordList.innerHTML = '';
  if(list.length === 0) {
    chordList.innerHTML = '<p>Lagu tidak ditemukan</p>';
    return;
  }
  list.forEach(item => {
    const div = document.createElement('div');
    div.className = 'chord-card';
    div.innerHTML = `<h3>${item.lagu}</h3>
                     <pre>${item.chord}</pre>`;
    chordList.appendChild(div);
  });
}

// filter lagu
function filterChords() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const filtered = chords.filter(item => item.lagu.toLowerCase().includes(q));
  renderChords(filtered);
}

// init
fetchChords();