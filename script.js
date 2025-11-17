// =================== TRANSLATIONS ===================
const translations = {
  en: {
    bandName: 'Wa Afrika Bend',
    tagline: 'Bringing rhythm to every moment',
    home: 'Home', music: 'Music', videos: 'Videos', events: 'Events', gallery: 'Gallery', contact: 'Contact',
    heroTitle: 'Wa Afrika Bend — Live the sound',
    heroLead: 'Secular band playing all genres — afrobeat, pop, reggae, gospel covers & more.',
    seeEvents: 'See Events', listenNow: 'Listen Now',
    musicLead: 'Play our latest singles or browse albums.',
    book: 'Book Us', bookTitle: 'Booking', bookingLead: 'Email: book@waafrikabend.com', phone: 'Phone: +255 700 000 000',
    contact: 'Contact', name: 'Name', email: 'Email', message: 'Message', send: 'Send', rights: 'All rights reserved.'
  },
  sw: {
    bandName: 'Wa Afrika Bend',
    tagline: 'Kutoa midundo kwa kila wakati',
    home: 'Mwanzo', music: 'Muziki', videos: 'Video', events: 'Matukio', gallery: 'Gallery', contact: 'Wasiliana',
    heroTitle: 'Wa Afrika Bend — Ayaishi sauti',
    heroLead: 'Bendi ya sekula inayoimba aina zote — afrobeat, pop, reggae, na zaidi.',
    seeEvents: 'Tazama Matukio', listenNow: 'Sikiliza Sasa',
    musicLead: 'Cheza nyimbo zetu za karibuni au angalia albamu.',
    book: 'Waambie', bookTitle: 'Kuweka Booking', bookingLead: 'Barua: book@waafrikabend.com', phone: 'Simu: +255 700 000 000',
    contact: 'Wasiliana', name: 'Jina', email: 'Barua pepe', message: 'Ujumbe', send: 'Tuma', rights: 'Haki zote zimehifadhiwa.'
  }
}

// =================== LANGUAGE SWITCH ===================
let currentLang = localStorage.getItem('wab_lang') || 'en';
const langBtn = document.getElementById('langBtn');
if(langBtn){
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'sw' : 'en';
    localStorage.setItem('wab_lang', currentLang);
    applyTranslations();
  });
}

function applyTranslations(){
  document.documentElement.setAttribute('data-lang', currentLang);
  const dict = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key]) el.textContent = dict[key];
  });
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
}
applyTranslations();

// =================== DYNAMIC NAV ===================
const navLinks = [
  {name: 'home', href:'index.html'},
  {name: 'music', href:'music.html'},
  {name: 'videos', href:'video.html'},
  {name: 'events', href:'event.html'},
  {name: 'gallery', href:'gallery.html'},
  {name: 'contact', href:'contact.html'}
];

const navList = document.getElementById('navList');
if(navList){
  navList.innerHTML = '';
  navLinks.forEach(link=>{
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.setAttribute('data-i18n', link.name);
    a.textContent = translations[currentLang][link.name];
    li.appendChild(a);
    navList.appendChild(li);
  });

  // Highlight current page
  const currentPage = window.location.pathname.split('/').pop();
  navList.querySelectorAll('a').forEach(a=>{
    if(a.getAttribute('href') === currentPage || (currentPage==='' && a.getAttribute('href')==='index.html')){
      a.classList.add('active');
    }
  });
}

// =================== MOBILE MENU ===================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
if(mobileMenuBtn && navList){
  mobileMenuBtn.addEventListener('click', ()=>{
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
  });

  if(window.innerWidth > 900){ navList.style.display = 'flex'; }
}

// =================== MUSIC ===================
const songs = [
  {id:1,title:'Nyimbo ya Moyo',artist:'Wa Afrika Bend',src:'samples/song1.mp3',thumb:'thumb1.jpg'},
  {id:2,title:'Safari Ya Jua',artist:'Wa Afrika Bend',src:'samples/song2.mp3',thumb:'thumb2.jpg'},
  {id:3,title:'Dance Tonight',artist:'Wa Afrika Bend',src:'samples/song3.mp3',thumb:'thumb3.jpg'}
];

const musicList = document.getElementById('musicList');
const audioPlayer = document.getElementById('audioPlayer');
const playerInfo = document.getElementById('playerInfo');

if(musicList){
  function renderSongs(){
    musicList.innerHTML = '';
    songs.forEach(s=>{
      const card = document.createElement('div'); card.className='song-card';
      card.innerHTML = `
        <div class="song-thumb"><img src="${s.thumb}" alt="${s.title}" style="width:100%;height:100%;object-fit:cover;border-radius:6px"/></div>
        <div class="song-meta">
          <h4>${s.title}</h4>
          <div class="muted">${s.artist}</div>
        </div>
        <div class="song-actions">
          <button class="btn" data-play="${s.id}">Play</button>
          <a class="btn outline" href="${s.src}" download>Download</a>
        </div>
      `;
      musicList.appendChild(card);
    });
  }
  renderSongs();

  musicList.addEventListener('click', e=>{
    const btn = e.target.closest('button[data-play]');
    if(!btn) return;
    const id = Number(btn.getAttribute('data-play'));
    const song = songs.find(x=>x.id===id);
    if(song && audioPlayer && playerInfo){
      audioPlayer.src = song.src;
      audioPlayer.play();
      playerInfo.textContent = `${song.title} — ${song.artist}`;
    }
  });
}

// =================== EVENTS ===================
const events = [
  {id:1,title:'Live at Dar Festival',date:'2025-11-14',place:'Dar es Salaam',ticket:'#'},
  {id:2,title:'City Square Concert',date:'2025-12-05',place:'Arusha',ticket:'#'}
];

const eventsList = document.getElementById('eventsList');
if(eventsList){
  function renderEvents(){
    eventsList.innerHTML = '';
    events.forEach(ev=>{
      const el = document.createElement('div'); el.className='event-item';
      el.innerHTML = `<div><strong>${ev.title}</strong><div class="muted">${ev.place} • ${ev.date}</div></div><a class="btn" href="${ev.ticket}">Book</a>`;
      eventsList.appendChild(el);
    });
  }
  renderEvents();
}

// =================== GALLERY ===================
const gallery = ['g1.jpg','g2.jpg','g3.jpg','g4.jpg','g5.jpg'];
const galleryGrid = document.getElementById('galleryGrid');
if(galleryGrid){
  function renderGallery(){
    galleryGrid.innerHTML = '';
    gallery.forEach(src=>{
      const img = document.createElement('img'); img.src = src; img.alt = 'gallery';
      galleryGrid.appendChild(img);
    });
  }
  renderGallery();
}

// =================== CONTACT ===================
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = {
      name: document.getElementById('contactName').value,
      email: document.getElementById('contactEmail').value,
      message: document.getElementById('contactMessage').value,
      date: new Date().toISOString()
    };
    const saved = JSON.parse(localStorage.getItem('wab_contacts')||'[]');
    saved.push(data); localStorage.setItem('wab_contacts', JSON.stringify(saved));
    alert((currentLang==='en')? 'Thanks! Message saved locally.' : 'Asante! Ujumbe umehifadhiwa kwa local.');
    contactForm.reset();
  });
}

// =================== YEAR ===================
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();