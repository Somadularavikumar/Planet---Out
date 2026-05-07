// ===== STATE =====
const STATE = {
  page: 'dashboard',
  workouts: JSON.parse(localStorage.getItem('af_workouts') || '[]'),
  bodyStats: JSON.parse(localStorage.getItem('af_stats') || '[]'),
  dietLogs: JSON.parse(localStorage.getItem('af_dietlogs') || '[]'),
  profile: JSON.parse(localStorage.getItem('af_profile') || '{"name":"Warrior","age":22,"weight":75,"height":178,"goal":"build_muscle"}'),
  prs: JSON.parse(localStorage.getItem('af_prs') || '[]'),
  activeWorkout: null,
  activeWorkoutIdx: 0,
  activeSet: 1,
  restTimerInterval: null,
  charMood: 'idle',
  currentCharIdx: 0,
  powerLevel: 9001,
  tipInterval: null,
  filterCategory: 'All',
  filterDifficulty: 'All',
  searchQuery: '',
};

function save() {
  localStorage.setItem('af_workouts', JSON.stringify(STATE.workouts));
  localStorage.setItem('af_stats', JSON.stringify(STATE.bodyStats));
  localStorage.setItem('af_dietlogs', JSON.stringify(STATE.dietLogs));
  localStorage.setItem('af_profile', JSON.stringify(STATE.profile));
  localStorage.setItem('af_prs', JSON.stringify(STATE.prs));
}

// ===== ROUTER =====
function navigate(page) {
  STATE.page = page;
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  const main = document.getElementById('main-content');
  main.style.animation = 'none';
  requestAnimationFrame(() => {
    main.style.animation = 'fadeIn .3s ease';
    main.innerHTML = PAGES[page]();
    INIT[page] && INIT[page]();
  });
  const moods = { dashboard:'idle', exercises:'idle', workouts:'pumped', diet:'eating', progress:'analyzing' };
  setCharMood(moods[page] || 'idle');
  setTimeout(() => setCharMood('idle'), 2000);
}

document.addEventListener('click', e => {
  const navItem = e.target.closest('.nav-item');
  if (navItem) { e.preventDefault(); navigate(navItem.dataset.page); }
});

// ===== ANIME CHARACTER SYSTEM =====
const ANIME_CHARS = [
  {
    name: 'NARUTO UZUMAKI', series: 'NARUTO', aura: '#ff9900', power: 9001,
    msgs: { idle:'Believe it!', pumped:'DATTEBAYO!! GO!!', eating:'Ramen time!', analyzing:'Shadow Clone strategy...', celebrating:"I'm gonna be Hokage!!" },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <polygon points="60,2 50,22 70,22" fill="#f5c518"/><polygon points="42,6 34,26 54,24" fill="#f5c518"/>
        <polygon points="28,18 24,40 46,34" fill="#f5c518"/><polygon points="78,6 86,26 66,24" fill="#f5c518"/>
        <polygon points="92,18 96,40 74,34" fill="#f5c518"/>
        <ellipse cx="60" cy="66" rx="32" ry="36" fill="#f5c090"/>
        <rect x="28" y="40" width="64" height="12" rx="3" fill="#1a6bb5"/>
        <rect x="28" y="40" width="64" height="6" rx="2" fill="#f5c518"/>
        <ellipse cx="28" cy="68" rx="6" ry="8" fill="#f5c090"/><ellipse cx="92" cy="68" rx="6" ry="8" fill="#f5c090"/>
        <ellipse cx="47" cy="64" rx="7" ry="6" fill="white"/><ellipse cx="47" cy="65" rx="4" ry="4" fill="#2260a8"/><ellipse cx="47" cy="65" rx="2" ry="2" fill="#111"/>
        <ellipse cx="73" cy="64" rx="7" ry="6" fill="white"/><ellipse cx="73" cy="65" rx="4" ry="4" fill="#2260a8"/><ellipse cx="73" cy="65" rx="2" ry="2" fill="#111"/>
        <circle cx="49" cy="62" r="1.2" fill="white"/><circle cx="75" cy="62" r="1.2" fill="white"/>
        <line x1="41" y1="55" x2="55" y2="56" stroke="#c9a010" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="65" y1="56" x2="79" y2="55" stroke="#c9a010" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="30" y1="70" x2="44" y2="68" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="29" y1="75" x2="43" y2="74" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="30" y1="80" x2="44" y2="80" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="76" y1="68" x2="90" y2="70" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="77" y1="74" x2="91" y2="75" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="76" y1="80" x2="90" y2="80" stroke="#d08050" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="60" cy="78" rx="4" ry="3" fill="#e0a878"/>
        <path d="M50,90 Q60,102 70,90" stroke="#c06040" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <rect x="52" y="98" width="16" height="10" rx="4" fill="#f5c090"/>
        <path d="M28,107 Q20,135 18,158 L102,158 Q100,135 92,107 Z" fill="#ff6600"/>
        <path d="M60,107 L46,120 L60,126 L74,120 Z" fill="#ff8830"/>
        <line x1="60" y1="126" x2="60" y2="155" stroke="#cc5000" stroke-width="1.5"/>
        <rect x="14" y="107" width="15" height="50" rx="7" fill="#ff6600"/>
        <rect x="91" y="107" width="15" height="50" rx="7" fill="#ff6600"/>
      </svg>`;
    }
  },
  {
    name: 'MONKEY D. LUFFY', series: 'ONE PIECE', aura: '#e83030', power: 8500,
    msgs: { idle:"I'm gonna be King!", pumped:'GEAR SECOND!! GOOO!!', eating:'MEAT!! MEAT!! MEAT!!', analyzing:'Finding the One Piece...', celebrating:"I'm the King of Pirates!!" },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <ellipse cx="60" cy="33" rx="46" ry="11" fill="#e8c84a"/><ellipse cx="60" cy="33" rx="46" ry="11" fill="none" stroke="#c9a020" stroke-width="2"/>
        <ellipse cx="60" cy="37" rx="27" ry="9" fill="#d9a830"/>
        <rect x="33" y="39" width="54" height="12" rx="4" fill="#1a1a1a"/>
        <ellipse cx="60" cy="72" rx="32" ry="34" fill="#f5c090"/>
        <rect x="33" y="38" width="54" height="5" rx="2" fill="#cc2222"/>
        <ellipse cx="28" cy="74" rx="6" ry="8" fill="#f5c090"/><ellipse cx="92" cy="74" rx="6" ry="8" fill="#f5c090"/>
        <line x1="72" y1="67" x2="80" y2="77" stroke="#cc4444" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="46" cy="67" rx="7" ry="7" fill="white"/><ellipse cx="46" cy="67" rx="4" ry="4" fill="#1a1a1a"/><circle cx="48" cy="65" r="1.3" fill="white"/>
        <ellipse cx="74" cy="67" rx="7" ry="7" fill="white"/><ellipse cx="74" cy="67" rx="4" ry="4" fill="#1a1a1a"/><circle cx="76" cy="65" r="1.3" fill="white"/>
        <rect x="39" y="57" width="14" height="3" rx="1.5" fill="#1a1a1a"/><rect x="67" y="57" width="14" height="3" rx="1.5" fill="#1a1a1a"/>
        <ellipse cx="60" cy="81" rx="4" ry="3" fill="#e0a878"/>
        <path d="M42,90 Q60,108 78,90" stroke="#1a1a1a" stroke-width="2.5" fill="#ff9090" stroke-linecap="round"/>
        <line x1="42" y1="90" x2="78" y2="90" stroke="#1a1a1a" stroke-width="1.5"/>
        <rect x="52" y="104" width="16" height="10" rx="4" fill="#f5c090"/>
        <path d="M28,113 Q20,135 18,158 L102,158 Q100,135 92,113 Z" fill="#cc2020"/>
        <path d="M60,113 L46,126 L60,132 L74,126 Z" fill="#dd3030"/>
        <path d="M46,126 L60,148 L74,126" fill="#f5dca0" stroke="#e8c88a" stroke-width="1"/>
        <rect x="13" y="113" width="16" height="50" rx="8" fill="#cc2020"/>
        <rect x="91" y="113" width="16" height="50" rx="8" fill="#cc2020"/>
      </svg>`;
    }
  },
  {
    name: 'SON GOKU', series: 'DRAGON BALL Z', aura: '#ffdd00', power: 9000,
    msgs: { idle:'Power up time!', pumped:'KAMEHAMEHA!!!', eating:'Gotta eat to grow stronger!', analyzing:'Sensing power levels...', celebrating:'I AM A SUPER SAIYAN!!' },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <polygon points="60,0 48,18 52,18" fill="#1a1a1a"/><polygon points="45,4 32,20 42,22" fill="#1a1a1a"/>
        <polygon points="30,12 22,34 40,30" fill="#1a1a1a"/><polygon points="75,4 88,20 78,22" fill="#1a1a1a"/>
        <polygon points="90,12 98,34 80,30" fill="#1a1a1a"/>
        <polygon points="55,2 40,24 60,22" fill="#222"/><polygon points="65,2 80,24 60,22" fill="#222"/>
        <ellipse cx="60" cy="68" rx="32" ry="36" fill="#f5c090"/>
        <rect x="28" y="44" width="10" height="26" rx="4" fill="#1a1a1a"/>
        <rect x="82" y="44" width="10" height="26" rx="4" fill="#1a1a1a"/>
        <ellipse cx="28" cy="70" rx="6" ry="8" fill="#f5c090"/><ellipse cx="92" cy="70" rx="6" ry="8" fill="#f5c090"/>
        <ellipse cx="47" cy="64" rx="7" ry="6" fill="white"/><ellipse cx="47" cy="65" rx="4" ry="4" fill="#1a1a1a"/><circle cx="49" cy="62" r="1.2" fill="white"/>
        <ellipse cx="73" cy="64" rx="7" ry="6" fill="white"/><ellipse cx="73" cy="65" rx="4" ry="4" fill="#1a1a1a"/><circle cx="75" cy="62" r="1.2" fill="white"/>
        <line x1="40" y1="54" x2="55" y2="57" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
        <line x1="65" y1="57" x2="80" y2="54" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="60" cy="78" rx="4" ry="3" fill="#e0a878"/>
        <path d="M50,89 Q60,99 70,89" stroke="#c06040" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <rect x="52" y="100" width="16" height="10" rx="4" fill="#f5c090"/>
        <path d="M28,109 Q20,135 18,158 L102,158 Q100,135 92,109 Z" fill="#ff7700"/>
        <path d="M60,109 L46,122 L60,128 L74,122 Z" fill="#2255aa"/>
        <line x1="60" y1="128" x2="60" y2="155" stroke="#cc5500" stroke-width="2"/>
        <rect x="13" y="109" width="16" height="50" rx="7" fill="#ff7700"/>
        <rect x="91" y="109" width="16" height="50" rx="7" fill="#ff7700"/>
        <rect x="13" y="144" width="16" height="8" rx="3" fill="#2255aa"/>
        <rect x="91" y="144" width="16" height="8" rx="3" fill="#2255aa"/>
      </svg>`;
    }
  },
  {
    name: 'ICHIGO KUROSAKI', series: 'BLEACH', aura: '#8844cc', power: 8800,
    msgs: { idle:'Soul Reaper mode...', pumped:'BANKAI!! TENSA ZANGETSU!', eating:'Fueling the hollow...', analyzing:'Reading spirit pressure...', celebrating:"I'm not falling here!!" },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <polygon points="60,2 50,20 70,20" fill="#e06010"/><polygon points="44,6 36,24 56,22" fill="#e06010"/>
        <polygon points="30,16 26,38 46,32" fill="#e06010"/><polygon points="76,6 84,24 64,22" fill="#e06010"/>
        <polygon points="90,16 94,38 74,32" fill="#e06010"/><polygon points="38,10 34,32 54,28" fill="#c85010"/>
        <polygon points="82,10 86,32 66,28" fill="#c85010"/>
        <ellipse cx="60" cy="68" rx="31" ry="36" fill="#f0c090"/>
        <ellipse cx="29" cy="70" rx="6" ry="8" fill="#f0c090"/><ellipse cx="91" cy="70" rx="6" ry="8" fill="#f0c090"/>
        <line x1="40" y1="56" x2="54" y2="53" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="66" y1="53" x2="80" y2="56" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="47" cy="65" rx="7" ry="5" fill="white"/><ellipse cx="47" cy="65" rx="4" ry="4" fill="#4a2200"/><circle cx="49" cy="63" r="1.2" fill="white"/>
        <ellipse cx="73" cy="65" rx="7" ry="5" fill="white"/><ellipse cx="73" cy="65" rx="4" ry="4" fill="#4a2200"/><circle cx="75" cy="63" r="1.2" fill="white"/>
        <ellipse cx="60" cy="78" rx="3.5" ry="2.5" fill="#d89060"/>
        <line x1="50" y1="91" x2="70" y2="91" stroke="#9a4020" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="52" y="100" width="16" height="10" rx="4" fill="#f0c090"/>
        <path d="M26,109 Q18,135 16,158 L104,158 Q102,135 94,109 Z" fill="#1a1a1a"/>
        <path d="M60,109 L44,124 L60,132 L76,124 Z" fill="#f0f0f0"/>
        <path d="M44,124 L60,150 L76,124" fill="#e0e0e0" stroke="#ccc" stroke-width="1"/>
        <rect x="92" y="82" width="5" height="68" rx="2" fill="#888"/>
        <rect x="89" y="77" width="11" height="7" rx="2" fill="#aa8822"/>
        <rect x="12" y="109" width="16" height="50" rx="7" fill="#1a1a1a"/>
        <rect x="92" y="109" width="16" height="50" rx="7" fill="#1a1a1a"/>
      </svg>`;
    }
  },
  {
    name: 'IZUKU MIDORIYA', series: 'MY HERO ACADEMIA', aura: '#22aa44', power: 7500,
    msgs: { idle:'Plus Ultra!!', pumped:'ONE FOR ALL FULL COWL!!', eating:'Analysis complete!', analyzing:'Writing in my notebook...', celebrating:'I CAN DO IT!! PLUS ULTRA!!' },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <ellipse cx="60" cy="40" rx="37" ry="27" fill="#2a7a3a"/>
        <ellipse cx="38" cy="46" rx="15" ry="13" fill="#2a7a3a"/><ellipse cx="82" cy="46" rx="15" ry="13" fill="#2a7a3a"/>
        <ellipse cx="60" cy="30" rx="22" ry="16" fill="#338844"/>
        <circle cx="42" cy="34" r="9" fill="#338844"/><circle cx="78" cy="34" r="9" fill="#338844"/>
        <ellipse cx="60" cy="73" rx="30" ry="34" fill="#f5c090"/>
        <circle cx="38" cy="77" r="2.5" fill="#e0a070" opacity=".7"/><circle cx="44" cy="82" r="2" fill="#e0a070" opacity=".7"/>
        <circle cx="35" cy="82" r="1.8" fill="#e0a070" opacity=".7"/><circle cx="82" cy="77" r="2.5" fill="#e0a070" opacity=".7"/>
        <circle cx="76" cy="82" r="2" fill="#e0a070" opacity=".7"/><circle cx="85" cy="82" r="1.8" fill="#e0a070" opacity=".7"/>
        <ellipse cx="30" cy="75" rx="6" ry="8" fill="#f5c090"/><ellipse cx="90" cy="75" rx="6" ry="8" fill="#f5c090"/>
        <ellipse cx="47" cy="69" rx="8" ry="8" fill="white"/><ellipse cx="47" cy="70" rx="5" ry="5" fill="#2a5a2a"/><ellipse cx="47" cy="70" rx="3" ry="3" fill="#111"/>
        <ellipse cx="73" cy="69" rx="8" ry="8" fill="white"/><ellipse cx="73" cy="70" rx="5" ry="5" fill="#2a5a2a"/><ellipse cx="73" cy="70" rx="3" ry="3" fill="#111"/>
        <circle cx="50" cy="67" r="1.5" fill="white"/><circle cx="76" cy="67" r="1.5" fill="white"/>
        <line x1="40" y1="59" x2="55" y2="59" stroke="#1a5a2a" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="65" y1="59" x2="80" y2="59" stroke="#1a5a2a" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="60" cy="83" rx="4" ry="3" fill="#e0a878"/>
        <path d="M50,93 Q60,105 70,93" stroke="#c06040" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <rect x="52" y="104" width="16" height="10" rx="4" fill="#f5c090"/>
        <path d="M28,113 Q20,135 18,158 L102,158 Q100,135 92,113 Z" fill="#228833"/>
        <rect x="18" y="128" width="84" height="9" rx="3" fill="#cccc44"/>
        <path d="M60,113 L46,125 L60,131 L74,125 Z" fill="#1a6628"/>
        <rect x="13" y="113" width="16" height="48" rx="7" fill="#228833"/>
        <rect x="91" y="113" width="16" height="48" rx="7" fill="#228833"/>
        <rect x="13" y="146" width="16" height="12" rx="4" fill="#cc2222"/>
        <rect x="91" y="146" width="16" height="12" rx="4" fill="#cc2222"/>
      </svg>`;
    }
  },
  {
    name: 'RORONOA ZORO', series: 'ONE PIECE', aura: '#00bb66', power: 8200,
    msgs: { idle:'Nothing happened...', pumped:'SANTORYU!! ONI GIRI!!', eating:'300 meals to get stronger!', analyzing:'Three sword geometry...', celebrating:"I'll become the World's Greatest!!" },
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" id="char-svg" style="animation:float 3s ease-in-out infinite;filter:drop-shadow(0 0 14px ${this.aura}88)">
        <defs><radialGradient id="cag" cx="50%" cy="90%" r="55%"><stop offset="0%" stop-color="${this.aura}" stop-opacity=".5"/><stop offset="100%" stop-color="${this.aura}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="60" cy="150" rx="52" ry="14" fill="url(#cag)"/>
        <ellipse cx="60" cy="43" rx="32" ry="17" fill="#228844"/>
        <ellipse cx="40" cy="47" rx="13" ry="9" fill="#228844"/><ellipse cx="80" cy="47" rx="13" ry="9" fill="#228844"/>
        <ellipse cx="60" cy="70" rx="31" ry="34" fill="#f5c090"/>
        <rect x="28" y="49" width="64" height="10" rx="3" fill="#1a1a1a"/>
        <rect x="28" y="47" width="64" height="7" rx="2" fill="#228844"/>
        <line x1="43" y1="56" x2="50" y2="76" stroke="#cc4444" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="29" cy="72" rx="6" ry="8" fill="#f5c090"/><ellipse cx="91" cy="72" rx="6" ry="8" fill="#f5c090"/>
        <circle cx="27" cy="68" r="2" fill="#ddcc44"/><circle cx="27" cy="73" r="2" fill="#ddcc44"/><circle cx="27" cy="78" r="2" fill="#ddcc44"/>
        <line x1="40" y1="58" x2="55" y2="61" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
        <line x1="65" y1="61" x2="80" y2="58" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="47" cy="66" rx="7" ry="5" fill="white"/><ellipse cx="47" cy="67" rx="4" ry="3.5" fill="#1a1a1a"/><circle cx="49" cy="65" r="1.2" fill="white"/>
        <ellipse cx="73" cy="66" rx="7" ry="5" fill="white"/><ellipse cx="73" cy="67" rx="4" ry="3.5" fill="#1a1a1a"/><circle cx="75" cy="65" r="1.2" fill="white"/>
        <ellipse cx="60" cy="79" rx="4" ry="3" fill="#d89060"/>
        <line x1="50" y1="91" x2="70" y2="91" stroke="#a06040" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="52" y="101" width="16" height="10" rx="4" fill="#f5c090"/>
        <path d="M28,110 Q20,135 18,158 L102,158 Q100,135 92,110 Z" fill="#f0f0f0"/>
        <path d="M60,110 L44,124 L60,132 L76,124 Z" fill="#d8d8d8"/>
        <path d="M44,124 Q52,128 60,124 Q68,128 76,124" fill="none" stroke="#ccc" stroke-width="1.5"/>
        <rect x="92" y="80" width="5" height="70" rx="2" fill="#888"/>
        <rect x="99" y="84" width="5" height="66" rx="2" fill="#999"/>
        <rect x="85" y="84" width="5" height="66" rx="2" fill="#777"/>
        <rect x="90" y="75" width="9" height="7" rx="2" fill="#aa8822"/>
        <rect x="97" y="79" width="9" height="7" rx="2" fill="#8844aa"/>
        <rect x="83" y="79" width="9" height="7" rx="2" fill="#22aa44"/>
        <rect x="12" y="110" width="16" height="50" rx="7" fill="#f0f0f0"/>
        <rect x="92" y="110" width="16" height="50" rx="7" fill="#f0f0f0"/>
      </svg>`;
    }
  },
];

function renderChar(idx, mood) {
  const char = ANIME_CHARS[idx];
  const display = document.getElementById('char-display');
  const nameLabel = document.getElementById('char-name-label');
  const seriesBadge = document.getElementById('char-series-badge');
  const moodEl = document.getElementById('char-mood-text');
  if (display) display.innerHTML = char.svg();
  if (nameLabel) nameLabel.textContent = char.name;
  if (seriesBadge) seriesBadge.textContent = char.series;
  if (moodEl) {
    const msg = char.msgs[mood] || char.msgs.idle;
    moodEl.textContent = msg;
    moodEl.style.background = `${char.aura}20`;
    moodEl.style.borderColor = `${char.aura}40`;
    moodEl.style.color = char.aura;
  }
  const powerEl = document.getElementById('power-val');
  if (powerEl) powerEl.textContent = char.power.toLocaleString();
}

function nextChar() {
  STATE.currentCharIdx = (STATE.currentCharIdx + 1) % ANIME_CHARS.length;
  const display = document.getElementById('char-display');
  if (display) { display.style.animation = 'char-switch .3s ease'; setTimeout(() => { display.style.animation = ''; }, 320); }
  renderChar(STATE.currentCharIdx, STATE.charMood);
}

function prevChar() {
  STATE.currentCharIdx = (STATE.currentCharIdx - 1 + ANIME_CHARS.length) % ANIME_CHARS.length;
  const display = document.getElementById('char-display');
  if (display) { display.style.animation = 'char-switch .3s ease'; setTimeout(() => { display.style.animation = ''; }, 320); }
  renderChar(STATE.currentCharIdx, STATE.charMood);
}

function setCharMood(mood) {
  STATE.charMood = mood;
  const char = ANIME_CHARS[STATE.currentCharIdx];
  const moodEl = document.getElementById('char-mood-text');
  if (!moodEl) return;
  const msg = char.msgs[mood] || char.msgs.idle;
  moodEl.textContent = msg;
  moodEl.style.background = `${char.aura}20`;
  moodEl.style.borderColor = `${char.aura}40`;
  moodEl.style.color = char.aura;
  const svg = document.getElementById('char-svg');
  if (svg) svg.style.animation = mood === 'pumped' ? 'shake .4s ease-in-out infinite' : 'float 3s ease-in-out infinite';
  const powerEl = document.getElementById('power-val');
  if (powerEl && (mood === 'pumped' || mood === 'celebrating')) {
    STATE.powerLevel = Math.min(STATE.powerLevel + Math.floor(Math.random() * 500 + 100), 99999);
    powerEl.textContent = STATE.powerLevel.toLocaleString();
    powerEl.style.color = char.aura;
  }
}

function toggleCharTip() {
  const tip = document.getElementById('char-tip');
  if (!tip) return;
  if (tip.classList.contains('hidden')) {
    const t = FITNESS_TIPS[Math.floor(Math.random() * FITNESS_TIPS.length)];
    tip.textContent = '💡 ' + t;
    tip.classList.remove('hidden');
    setTimeout(() => tip.classList.add('hidden'), 5000);
  } else {
    tip.classList.add('hidden');
  }
}

// Random tip every 15s
setInterval(() => {
  const tip = document.getElementById('char-tip');
  if (tip && !tip.classList.contains('hidden')) return;
  if (Math.random() > 0.6 && tip) {
    const t = FITNESS_TIPS[Math.floor(Math.random() * FITNESS_TIPS.length)];
    tip.textContent = '💡 ' + t; tip.classList.remove('hidden');
    setTimeout(() => tip.classList.add('hidden'), 4500);
  }
}, 15000);

// ===== CONFETTI =====
function confetti(count = 20) {
  const symbols = ['🌟','⚡','🏆','💪','🔥','🎯','⭐','💥'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left = Math.random() * window.innerWidth + 'px';
      el.style.top = Math.random() * window.innerHeight * 0.5 + window.innerHeight * 0.3 + 'px';
      el.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }, i * 80);
  }
}

// ===== REST TIMER =====
let _timerRemainder = 0, _timerTotal = 0;
function startTimer(seconds) {
  clearInterval(STATE.restTimerInterval);
  _timerRemainder = seconds; _timerTotal = seconds;
  const wrap = document.getElementById('rest-timer');
  const count = document.getElementById('timer-count');
  const bar = document.getElementById('timer-bar');
  if (!wrap) return;
  wrap.classList.remove('hidden');
  count.textContent = seconds;
  bar.style.width = '0%';
  STATE.restTimerInterval = setInterval(() => {
    _timerRemainder--;
    if (!count) { clearInterval(STATE.restTimerInterval); return; }
    count.textContent = _timerRemainder;
    count.style.color = _timerRemainder <= 10 ? '#ef4444' : 'var(--orange)';
    const pct = ((_timerTotal - _timerRemainder) / _timerTotal) * 100;
    if (bar) bar.style.width = pct + '%';
    if (_timerRemainder <= 0) {
      clearInterval(STATE.restTimerInterval);
      if (wrap) wrap.classList.add('hidden');
    }
  }, 1000);
}

function cancelTimer() {
  clearInterval(STATE.restTimerInterval);
  const wrap = document.getElementById('rest-timer');
  if (wrap) wrap.classList.add('hidden');
}

// ===== MODAL =====
function openModal(html, onOpen) {
  document.getElementById('modal-backdrop').classList.remove('hidden');
  const container = document.getElementById('modal-container');
  container.innerHTML = html;
  container.style.display = 'flex';
  if (onOpen) onOpen();
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
  document.getElementById('modal-container').innerHTML = '';
}

// ===== HELPERS =====
function categoryColor(cat) {
  return { Chest:'#ff6b35', Back:'#a855f7', Legs:'#06b6d4', Shoulders:'#22c55e', Arms:'#eab308', Core:'#ec4899', Cardio:'#f97316' }[cat] || '#94a3b8';
}
function catIcon(cat) {
  return { Chest:'🫀', Back:'🦅', Legs:'🦵', Shoulders:'💪', Arms:'🔱', Core:'⚡', Cardio:'🏃' }[cat] || '🏅';
}
function diffColor(d) {
  return { Beginner:'#22c55e', Intermediate:'#eab308', Advanced:'#ef4444' }[d] || '#94a3b8';
}
function uuid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
function fmtDate(iso) { return iso ? iso.slice(0,10) : ''; }
function today() { return new Date().toISOString().slice(0,10); }

// ===== PAGES =====
const PAGES = {

// ============================================================
// DASHBOARD
// ============================================================
dashboard() {
  const completedWorkouts = STATE.workouts.filter(w => w.completed).length;
  const weekWorkouts = STATE.workouts.filter(w => w.completed && w.completedAt && w.completedAt.slice(0,10) >= (() => { const d = new Date(); d.setDate(d.getDate()-7); return d.toISOString().slice(0,10); })()).length;
  const q = ANIME_QUOTES[Math.floor(Math.random() * ANIME_QUOTES.length)];
  const muscles = [
    {name:'Chest',icon:'🫀',level:75,color:'#ff6b35'}, {name:'Back',icon:'🦅',level:82,color:'#a855f7'},
    {name:'Legs',icon:'🦵',level:68,color:'#06b6d4'}, {name:'Shoulders',icon:'💪',level:71,color:'#22c55e'},
    {name:'Arms',icon:'🔱',level:79,color:'#eab308'}, {name:'Core',icon:'⚡',level:65,color:'#ec4899'},
  ];
  return `
  <div class="hero">
    <div class="hero-speedlines">
      ${[...Array(5)].map((_,i)=>`<div class="speedline" style="top:${15+i*16}%;animation-delay:${i*.4}s;animation-duration:${2.5+i*.4}s"></div>`).join('')}
    </div>
    <h1 class="bangers gradient-text" style="font-size:3rem;line-height:1.1;margin-bottom:.5rem">WELCOME BACK,<br><span style="color:var(--orange)">${STATE.profile.name || 'WARRIOR'}! ⚡</span></h1>
    <p style="color:var(--muted);max-width:500px;margin-bottom:.4rem;line-height:1.6">"${q.text}"</p>
    <p style="color:var(--orange);font-weight:700;font-size:.85rem;margin-bottom:1.5rem">— ${q.author}</p>
    <button class="btn btn-orange anim-pulse" onclick="navigate('workouts')" style="font-size:1rem">⚡ START TRAINING NOW!</button>
  </div>

  <div class="g3 mb-4">
    ${[
      {v:completedWorkouts,label:'Total Workouts',icon:'🏋️',color:'#ff6b35'},
      {v:weekWorkouts,label:'This Week',icon:'📅',color:'#a855f7'},
      {v:STATE.bodyStats.length,label:'Stats Logged',icon:'📊',color:'#06b6d4'},
    ].map(s=>`
    <div class="card" style="border-color:${s.color}22;background:linear-gradient(135deg,${s.color}08,var(--card))">
      <div style="font-size:1.8rem;margin-bottom:8px">${s.icon}</div>
      <div class="bangers" style="font-size:2.8rem;color:${s.color};line-height:1">${s.v}</div>
      <div style="color:var(--muted);font-size:.82rem;margin-top:4px;font-weight:600">${s.label}</div>
    </div>`).join('')}
  </div>

  <div class="g2 mb-4">
    <div class="card">
      <h2 class="bangers mb-3" style="font-size:1.4rem">⚡ QUICK ACTIONS</h2>
      ${[
        {icon:'💪',label:'Browse Exercises',desc:'12+ exercises, 60+ variations',page:'exercises',color:'#a855f7'},
        {icon:'🔥',label:'Create Workout',desc:'Build your custom routine',page:'workouts',color:'#ff6b35'},
        {icon:'🥗',label:'View Diet Plans',desc:'5 expert meal plans',page:'diet',color:'#22c55e'},
        {icon:'📊',label:'Track Progress',desc:'Log body stats & gains',page:'progress',color:'#eab308'},
      ].map(a=>`
      <div onclick="navigate('${a.page}')" style="display:flex;align-items:center;gap:.9rem;padding:.7rem;border-radius:10px;border:1px solid ${a.color}1a;cursor:pointer;margin-bottom:.5rem;transition:all .15s" onmouseenter="this.style.background='${a.color}0d'" onmouseleave="this.style.background='transparent'">
        <div style="width:40px;height:40px;border-radius:9px;background:${a.color}20;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0">${a.icon}</div>
        <div style="flex:1"><div style="font-weight:800;color:var(--text);font-size:.9rem">${a.label}</div><div style="color:var(--dim);font-size:.75rem">${a.desc}</div></div>
        <span style="color:${a.color}">→</span>
      </div>`).join('')}
    </div>

    <div class="card">
      <h2 class="bangers mb-3" style="font-size:1.4rem">💪 MUSCLE POWER LEVELS</h2>
      ${muscles.map(m=>`
      <div style="margin-bottom:.8rem">
        <div style="display:flex;justify-content:space-between;margin-bottom:3px">
          <span style="font-weight:700;font-size:.88rem">${m.icon} ${m.name}</span>
          <span style="font-weight:800;color:${m.color};font-size:.88rem">LVL ${m.level}</span>
        </div>
        <div class="power-bar"><div class="power-fill" style="width:${m.level}%;background:linear-gradient(90deg,${m.color}88,${m.color})"></div></div>
      </div>`).join('')}
    </div>
  </div>

  <div class="card" style="background:linear-gradient(135deg,rgba(168,85,247,.08),rgba(6,182,212,.04));border-color:rgba(168,85,247,.18)">
    <h2 class="bangers mb-3" style="font-size:1.4rem">🌟 TODAY'S MISSION</h2>
    <div class="g3">
      ${[
        {icon:'🏋️',task:'Complete Workout',done:weekWorkouts>0,color:'#ff6b35',page:'workouts'},
        {icon:'🥗',task:'Log All Meals',done:STATE.dietLogs.filter(l=>l.date===today()).length>0,color:'#22c55e',page:'diet'},
        {icon:'💧',task:'Drink 3L Water',done:false,color:'#06b6d4',page:null},
        {icon:'😴',task:'Sleep 8 Hours',done:false,color:'#a855f7',page:null},
        {icon:'📏',task:'Log Body Stats',done:STATE.bodyStats.some(s=>s.date===today()),color:'#eab308',page:'progress'},
        {icon:'🧘',task:'10min Stretching',done:false,color:'#ec4899',page:null},
      ].map(m=>`
      <div onclick="${m.page?`navigate('${m.page}')`:'toggleMission(this)'}" style="padding:.8rem;border-radius:10px;border:1px solid ${m.done?m.color+'44':'rgba(255,255,255,.05)'};background:${m.done?m.color+'0d':'rgba(255,255,255,.02)'};cursor:pointer;display:flex;align-items:center;gap:.6rem;transition:all .2s">
        <span style="font-size:1.2rem">${m.icon}</span>
        <div>
          <div style="font-weight:700;font-size:.82rem;color:${m.done?m.color:'var(--text)'}${m.done?';text-decoration:line-through':''}">${m.task}</div>
          <div style="font-size:.7rem;color:${m.done?m.color:'var(--dim)'}">${m.done?'✓ Complete':'Pending'}</div>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
},

// ============================================================
// EXERCISES
// ============================================================
exercises() {
  const cats = ['All', ...new Set(EXERCISES.map(e => e.category))];
  const totalVars = EXERCISES.reduce((s,e)=>s+(e.variations?.length||0),0);
  const filtered = EXERCISES.filter(e => {
    if (STATE.filterCategory !== 'All' && e.category !== STATE.filterCategory) return false;
    if (STATE.filterDifficulty !== 'All' && e.difficulty !== STATE.filterDifficulty) return false;
    if (STATE.searchQuery) {
      const q = STATE.searchQuery.toLowerCase();
      return e.name.toLowerCase().includes(q) || e.muscles.some(m=>m.toLowerCase().includes(q)) || e.category.toLowerCase().includes(q);
    }
    return true;
  });

  return `
  <div class="flex-between mb-4">
    <div>
      <h1 class="page-title gradient-text">🏋️ EXERCISE ARSENAL</h1>
      <p class="text-muted">${EXERCISES.length} exercises · ${totalVars}+ variations · All with video guides</p>
    </div>
  </div>

  <div style="display:flex;gap:.8rem;margin-bottom:1.2rem;flex-wrap:wrap">
    <input id="ex-search" placeholder="🔍 Search exercises, muscles..." value="${STATE.searchQuery}" oninput="STATE.searchQuery=this.value;refreshExercises()" style="flex:1;min-width:200px" />
    <select onchange="STATE.filterDifficulty=this.value;refreshExercises()" style="width:155px">
      <option value="All" ${STATE.filterDifficulty==='All'?'selected':''}>All Levels</option>
      <option value="Beginner" ${STATE.filterDifficulty==='Beginner'?'selected':''}>Beginner</option>
      <option value="Intermediate" ${STATE.filterDifficulty==='Intermediate'?'selected':''}>Intermediate</option>
      <option value="Advanced" ${STATE.filterDifficulty==='Advanced'?'selected':''}>Advanced</option>
    </select>
  </div>

  <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.5rem">
    ${cats.map(cat=>{
      const color = cat==='All'?'#ff6b35':categoryColor(cat);
      const cnt = cat==='All'?EXERCISES.length:EXERCISES.filter(e=>e.category===cat).length;
      return `<div class="filter-pill${STATE.filterCategory===cat?' active':''}" onclick="STATE.filterCategory='${cat}';refreshExercises()">
        ${catIcon(cat)} ${cat} <span class="filter-count">${cnt}</span>
      </div>`;
    }).join('')}
  </div>

  <div id="ex-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:1.1rem">
    ${renderExerciseCards(filtered)}
  </div>`;
},

// ============================================================
// WORKOUTS
// ============================================================
workouts() {
  return `
  <div class="flex-between mb-4">
    <div>
      <h1 class="page-title gradient-text">🔥 WORKOUT BUILDER</h1>
      <p class="text-muted">Build routines, track sets & reps, smash personal records</p>
    </div>
    <button class="btn btn-orange" onclick="openCreateWorkout()">⚡ NEW WORKOUT</button>
  </div>

  <h2 class="bangers mb-2" style="font-size:1.4rem;color:var(--muted)">📋 PRESET ROUTINES</h2>
  <div class="g2 mb-4">
    ${PRESET_WORKOUTS.map((p,i)=>`
    <div class="workout-card">
      <div style="display:flex;align-items:center;gap:.8rem;margin-bottom:1rem">
        <span style="font-size:2rem">${p.icon}</span>
        <div><div style="font-weight:800">${p.name}</div><div style="font-size:.78rem;color:var(--muted)">${p.exercises.length} exercises</div></div>
      </div>
      ${p.exercises.map(ex=>`
      <div style="display:flex;justify-content:space-between;font-size:.8rem;color:var(--dim);padding:3px 0;border-bottom:1px solid rgba(255,255,255,.03)">
        <span>${ex.name}</span><span style="color:var(--muted);font-weight:700">${ex.sets}×${ex.reps}</span>
      </div>`).join('')}
      <button class="btn btn-purple btn-block mt-1" style="margin-top:1rem" onclick="startPresetWorkout(${i})">▶ START NOW</button>
    </div>`).join('')}
  </div>

  ${STATE.workouts.length > 0 ? `
  <h2 class="bangers mb-2" style="font-size:1.4rem;color:var(--muted)">📁 MY SAVED WORKOUTS</h2>
  <div style="display:flex;flex-direction:column;gap:.7rem">
    ${STATE.workouts.slice().reverse().map(w=>`
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;padding:1rem 1.2rem;border-color:${w.completed?'rgba(34,197,94,.18)':'rgba(255,255,255,.05)'}">
      <div style="display:flex;align-items:center;gap:.9rem">
        <div style="width:40px;height:40px;border-radius:9px;background:${w.completed?'rgba(34,197,94,.12)':'rgba(255,107,53,.1)'};display:flex;align-items:center;justify-content:center;font-size:1.3rem">${w.completed?'✅':'🏋️'}</div>
        <div>
          <div style="font-weight:800">${w.name}</div>
          <div style="font-size:.75rem;color:var(--dim)">${w.exercises.length} exercises · ${w.completed?'Completed '+fmtDate(w.completedAt):'Pending'}</div>
        </div>
      </div>
      <div style="display:flex;gap:7px">
        ${!w.completed?`<button class="btn btn-orange btn-sm" onclick="startSavedWorkout('${w.id}')">▶ Start</button>`:''}
        <button class="btn btn-ghost btn-sm" onclick="deleteWorkout('${w.id}')">🗑</button>
      </div>
    </div>`).join('')}
  </div>` : ''}`;
},

// ============================================================
// DIET
// ============================================================
diet() {
  const todayLogs = STATE.dietLogs.filter(l => l.date === today());
  const todayCal = todayLogs.reduce((s,l)=>s+(l.calories||0),0);
  return `
  <div class="mb-4">
    <h1 class="page-title gradient-text">🍱 NUTRITION DOJO</h1>
    <p class="text-muted">5 expert diet plans with full meal schedules, macros, and food tracking</p>
  </div>

  ${todayCal > 0 ? `
  <div class="calorie-tracker mb-4">
    <div style="display:flex;align-items:center;gap:1rem">
      <span style="font-size:2rem">📊</span>
      <div>
        <div style="font-weight:800">Today's Intake</div>
        <div class="bangers" style="font-size:1.6rem;color:#22c55e">${todayCal.toLocaleString()} kcal logged</div>
      </div>
      <div style="margin-left:auto;font-size:.8rem;color:var(--dim)">${todayLogs.length} meals tracked</div>
    </div>
  </div>` : ''}

  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem">
    ${DIETS.map(d=>`
    <div class="diet-card" onclick="openDietModal('${d.id}')" style="border-color:${d.color}22" onmouseenter="this.style.boxShadow='0 20px 50px ${d.color}1a';this.style.borderColor='${d.color}44';this.style.transform='translateY(-4px)'" onmouseleave="this.style.boxShadow='';this.style.borderColor='${d.color}22';this.style.transform=''">
      <div style="display:flex;align-items:center;gap:.8rem;margin-bottom:1.2rem;padding-bottom:1rem;border-bottom:1px solid ${d.color}18">
        <div style="width:54px;height:54px;border-radius:13px;background:${d.color}1a;border:1px solid ${d.color}33;display:flex;align-items:center;justify-content:center;font-size:1.9rem">${d.icon}</div>
        <div>
          <div class="bangers" style="font-size:1.15rem">${d.name}</div>
          <div style="font-size:.72rem;color:var(--dim);line-height:1.4">${d.goal}</div>
        </div>
      </div>
      <div style="text-align:center;margin-bottom:1rem">
        <div class="bangers" style="font-size:2.4rem;color:${d.color};line-height:1">${d.calories.toLocaleString()}</div>
        <div style="font-size:.72rem;color:var(--dim)">calories / day</div>
      </div>
      ${[{label:'Protein',v:d.macros.protein,max:250,color:'#ff6b35'},{label:'Carbs',v:d.macros.carbs,max:500,color:'#eab308'},{label:'Fat',v:d.macros.fat,max:200,color:'#a855f7'}].map(m=>`
      <div class="macro-bar-wrap">
        <div class="macro-label-row"><span style="color:var(--muted);font-weight:700">${m.label}</span><span style="color:${m.color};font-weight:800">${m.v}g</span></div>
        <div class="mbar"><div class="mbar-fill" style="width:${Math.min(m.v/m.max*100,100)}%;background:${m.color}"></div></div>
      </div>`).join('')}
      <div style="display:flex;gap:7px;margin-top:1rem;flex-wrap:wrap">
        <span class="tag" style="background:${d.color}15;color:${d.color}">${d.meals.length} meals/day</span>
        <span class="tag" style="background:rgba(255,255,255,.05);color:var(--muted)">${d.supplements.length} supplements</span>
      </div>
      <button class="btn btn-block mt-1" style="margin-top:.9rem;background:${d.color}1a;color:${d.color};border:1px solid ${d.color}33">VIEW FULL PLAN →</button>
    </div>`).join('')}
  </div>`;
},

// ============================================================
// PROGRESS
// ============================================================
progress() {
  const completedW = STATE.workouts.filter(w=>w.completed).length;
  const weekW = STATE.workouts.filter(w=>w.completed&&w.completedAt&&w.completedAt.slice(0,10)>=(()=>{const d=new Date();d.setDate(d.getDate()-7);return d.toISOString().slice(0,10)})()).length;
  const latestStat = STATE.bodyStats[STATE.bodyStats.length-1] || {};
  const prevStat = STATE.bodyStats[STATE.bodyStats.length-2] || {};
  const achs = [
    {icon:'🏆',name:'First Workout',desc:'Complete your first session',done:completedW>0},
    {icon:'🔥',name:'5 Workouts',desc:'Complete 5 total workouts',done:completedW>=5},
    {icon:'⚡',name:'Weekly Warrior',desc:'3 workouts in one week',done:weekW>=3},
    {icon:'💪',name:'Consistent',desc:'10 active days tracked',done:STATE.bodyStats.length>=10},
    {icon:'🌟',name:'Dedicated',desc:'20 total workouts',done:completedW>=20},
    {icon:'🏅',name:'Elite',desc:'50 total workouts',done:completedW>=50},
  ];

  return `
  <div class="flex-between mb-4">
    <div>
      <h1 class="page-title gradient-text">📊 POWER LEVEL TRACKER</h1>
      <p class="text-muted">Track body stats, workouts, unlock achievements</p>
    </div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-orange" onclick="openLogStats()">+ LOG STATS</button>
      <button class="btn btn-ghost" onclick="openEditProfile()">✏️ Profile</button>
    </div>
  </div>

  <div class="card mb-4" style="background:linear-gradient(135deg,rgba(255,107,53,.07),rgba(168,85,247,.04));border-color:rgba(255,107,53,.18)">
    <div style="display:flex;align-items:center;gap:2rem;flex-wrap:wrap">
      <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#ff6b35,#a855f7);display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0">⚡</div>
      <div style="flex:1">
        <div class="bangers" style="font-size:1.5rem">${STATE.profile.name || 'Warrior'}</div>
        <div style="display:flex;gap:1.5rem;flex-wrap:wrap;margin-top:4px">
          ${[{l:'Age',v:STATE.profile.age,u:'yrs'},{l:'Weight',v:latestStat.weight||STATE.profile.weight,u:'kg'},{l:'Height',v:STATE.profile.height,u:'cm'},{l:'Goal',v:(STATE.profile.goal||'').replace(/_/g,' ').toUpperCase(),u:''}].map(s=>`
          <div><div style="font-size:.68rem;color:var(--dim)">${s.l}</div><div style="font-weight:800;font-size:.9rem">${s.v||'—'} ${s.u}</div></div>`).join('')}
        </div>
      </div>
      <div style="display:flex;gap:1.5rem">
        ${[{v:completedW,l:'Total',c:'#ff6b35'},{v:weekW,l:'This Week',c:'#a855f7'},{v:STATE.bodyStats.length,l:'Logs',c:'#22c55e'}].map(s=>`
        <div style="text-align:center"><div class="bangers" style="font-size:1.8rem;color:${s.c}">${s.v}</div><div style="font-size:.68rem;color:var(--dim)">${s.l}</div></div>`).join('')}
      </div>
    </div>
  </div>

  ${STATE.bodyStats.length > 0 ? `
  <div class="g4 mb-4">
    ${[
      {l:'WEIGHT',v:latestStat.weight,u:'kg',icon:'⚖️',c:'#ff6b35',chg:latestStat.weight&&prevStat.weight?+(latestStat.weight-prevStat.weight).toFixed(1):null},
      {l:'BODY FAT',v:latestStat.body_fat,u:'%',icon:'🔥',c:'#a855f7',chg:latestStat.body_fat&&prevStat.body_fat?+(latestStat.body_fat-prevStat.body_fat).toFixed(1):null},
      {l:'WAIST',v:latestStat.waist,u:'cm',icon:'📏',c:'#06b6d4',chg:latestStat.waist&&prevStat.waist?+(latestStat.waist-prevStat.waist).toFixed(1):null},
      {l:'ARMS',v:latestStat.arms,u:'cm',icon:'💪',c:'#22c55e',chg:latestStat.arms&&prevStat.arms?+(latestStat.arms-prevStat.arms).toFixed(1):null},
    ].map(s=>`
    <div class="stat-card" style="border-color:${s.c}22">
      <div style="display:flex;justify-content:space-between">
        <div>
          <div style="color:var(--dim);font-size:.75rem;font-weight:700;margin-bottom:4px">${s.l}</div>
          <div class="stat-value" style="color:${s.c}">${s.v||'—'} <span style="font-size:.9rem;color:var(--dim)">${s.u}</span></div>
          ${s.chg!==null?`<div style="font-size:.72rem;font-weight:700;color:${s.chg>0?'#22c55e':s.chg<0?'#ef4444':'#64748b'}">${s.chg>0?'▲':s.chg<0?'▼':'—'} ${Math.abs(s.chg)}${s.u}</div>`:''}
        </div>
        <div style="font-size:1.8rem">${s.icon}</div>
      </div>
    </div>`).join('')}
  </div>` : ''}

  <div class="card mb-4">
    <h2 class="bangers mb-3" style="font-size:1.4rem">📈 WEIGHT HISTORY</h2>
    ${STATE.bodyStats.length < 2 ? `
    <div style="text-align:center;padding:3rem;color:var(--dim)">
      <div style="font-size:3rem;margin-bottom:12px">📊</div>
      <div class="bangers" style="font-size:1.3rem;margin-bottom:8px">LOG YOUR FIRST STATS!</div>
      <p style="font-size:.85rem">Click "LOG STATS" above to start tracking your transformation</p>
      <button class="btn btn-orange mt-1" style="margin-top:1rem" onclick="openLogStats()">+ LOG NOW</button>
    </div>` : `
    <div id="progress-chart-wrap" style="position:relative;overflow:hidden;border-radius:12px;padding:0">
      <canvas id="weight-chart" height="220" style="width:100%;display:block"></canvas>
    </div>`}
  </div>

  <div class="card">
    <h2 class="bangers mb-3" style="font-size:1.4rem">🏅 ACHIEVEMENTS</h2>
    <div class="g3">
      ${achs.map(a=>`
      <div class="achievement${a.done?' done':''}">
        <div style="font-size:2rem;margin-bottom:4px;opacity:${a.done?1:.35}">${a.icon}</div>
        <div style="font-weight:800;color:${a.done?'#eab308':'var(--muted)'};font-size:.82rem">${a.name}</div>
        <div style="font-size:.7rem;color:var(--dim);margin-top:2px">${a.desc}</div>
        ${a.done?`<div style="margin-top:6px;font-size:.68rem;font-weight:800;color:#eab308;background:rgba(234,179,8,.1);border-radius:4px;padding:2px 6px;display:inline-block">✓ UNLOCKED</div>`:''}
      </div>`).join('')}
    </div>
  </div>`;
}
}; // end PAGES

// ===== INIT CALLBACKS =====
const INIT = {
  progress() {
    if (STATE.bodyStats.length >= 2) {
      requestAnimationFrame(() => drawWeightChart());
    }
  }
};

// ===== DRAW CHART =====
function drawWeightChart() {
  const canvas = document.getElementById('weight-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.parentElement.offsetWidth;
  const height = 220;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  ctx.scale(dpr, dpr);

  const data = STATE.bodyStats.filter(s => s.weight).map(s => ({
    date: s.date ? s.date.slice(5) : '',
    weight: parseFloat(s.weight)
  }));
  if (data.length < 2) return;

  const pad = { top: 20, right: 20, bottom: 40, left: 50 };
  const W = width - pad.left - pad.right;
  const H = height - pad.top - pad.bottom;
  const weights = data.map(d => d.weight);
  const minW = Math.min(...weights) - 1;
  const maxW = Math.max(...weights) + 1;

  const xScale = i => pad.left + (i / (data.length - 1)) * W;
  const yScale = v => pad.top + H - ((v - minW) / (maxW - minW)) * H;

  // Background
  ctx.fillStyle = 'rgba(255,255,255,0.01)';
  ctx.fillRect(0, 0, width, height);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (H / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + W, y); ctx.stroke();
    const v = maxW - ((maxW - minW) / 4) * i;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Nunito';
    ctx.textAlign = 'right';
    ctx.fillText(v.toFixed(1), pad.left - 6, y + 4);
  }

  // X labels
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  const step = Math.max(1, Math.floor(data.length / 6));
  data.forEach((d, i) => {
    if (i % step === 0 || i === data.length - 1) {
      ctx.fillText(d.date, xScale(i), height - 8);
    }
  });

  // Area fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + H);
  grad.addColorStop(0, 'rgba(255,107,53,0.35)');
  grad.addColorStop(1, 'rgba(255,107,53,0.02)');
  ctx.beginPath();
  ctx.moveTo(xScale(0), pad.top + H);
  data.forEach((d, i) => ctx.lineTo(xScale(i), yScale(d.weight)));
  ctx.lineTo(xScale(data.length - 1), pad.top + H);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = '#ff6b35';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  data.forEach((d, i) => { i === 0 ? ctx.moveTo(xScale(i), yScale(d.weight)) : ctx.lineTo(xScale(i), yScale(d.weight)); });
  ctx.stroke();

  // Dots
  data.forEach((d, i) => {
    ctx.beginPath();
    ctx.arc(xScale(i), yScale(d.weight), 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ff6b35';
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

// ===== EXERCISE FUNCTIONS =====
function renderExerciseCards(list) {
  if (!list.length) return `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--dim)"><div style="font-size:3rem">🔍</div><div class="bangers" style="font-size:1.3rem">No exercises found</div></div>`;
  return list.map(ex => {
    const color = categoryColor(ex.category);
    return `
    <div class="ex-card" onclick="openExerciseModal('${ex.id}')">
      <div class="ex-thumb">
        <img src="https://img.youtube.com/vi/${ex.videoId}/mqdefault.jpg" alt="${ex.name}" loading="lazy" />
        <div class="ex-thumb-overlay"><div class="play-btn">▶</div></div>
        <div class="ex-cat-badge" style="background:${color}dd">${catIcon(ex.category)} ${ex.category}</div>
      </div>
      <div class="ex-body">
        <div class="ex-name">${ex.name}</div>
        <div class="ex-tags">
          <span class="tag" style="background:${diffColor(ex.difficulty)}18;color:${diffColor(ex.difficulty)};border:1px solid ${diffColor(ex.difficulty)}30">${ex.difficulty}</span>
          <span class="tag" style="background:rgba(255,255,255,.05);color:var(--muted)">${ex.equipment}</span>
        </div>
        <div class="ex-meta">
          <span style="color:${color};font-weight:800">${ex.sets}×${ex.reps}</span>
          <span style="color:var(--border)">•</span>
          <span>${ex.variations.length} variations</span>
          <span style="color:var(--border)">•</span>
          <span>Rest ${ex.rest}s</span>
        </div>
        <div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap">
          ${ex.muscles.slice(0,2).map(m=>`<span style="font-size:.7rem;color:var(--muted);background:rgba(255,255,255,.04);padding:2px 5px;border-radius:4px">${m}</span>`).join('')}
        </div>
      </div>
    </div>`;
  }).join('');
}

function refreshExercises() {
  const filtered = EXERCISES.filter(e => {
    if (STATE.filterCategory !== 'All' && e.category !== STATE.filterCategory) return false;
    if (STATE.filterDifficulty !== 'All' && e.difficulty !== STATE.filterDifficulty) return false;
    if (STATE.searchQuery) {
      const q = STATE.searchQuery.toLowerCase();
      return e.name.toLowerCase().includes(q) || e.muscles.some(m=>m.toLowerCase().includes(q)) || e.category.toLowerCase().includes(q);
    }
    return true;
  });
  const grid = document.getElementById('ex-grid');
  if (grid) grid.innerHTML = renderExerciseCards(filtered);
  document.querySelectorAll('.filter-pill').forEach(p => {
    const txt = p.textContent.trim().split(' ').slice(0,-1).join(' ').trim();
    const cat = txt.replace(/[^\w\s]/g,'').trim();
    p.classList.toggle('active', cat === STATE.filterCategory || (STATE.filterCategory === 'All' && p.textContent.includes('All')));
  });
}

function openExerciseModal(exId) {
  const ex = EXERCISES.find(e => e.id === exId);
  if (!ex) return;
  const color = categoryColor(ex.category);
  let activeVideoId = ex.videoId;
  let activeTab = 'overview';

  const render = (vid, tab) => `
  <div class="modal" style="max-width:720px;padding:0;overflow:hidden">
    <div style="position:relative;background:#000;border-radius:20px 20px 0 0;overflow:hidden">
      <div class="yt-embed" style="border-radius:0;margin:0">
        <iframe src="https://www.youtube.com/embed/${vid}?rel=0&modestbranding=1" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe>
      </div>
      <button onclick="closeModal()" style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.7);border:none;border-radius:50%;width:34px;height:34px;color:white;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center">✕</button>
    </div>
    <div style="padding:1.5rem">
      <div class="flex-between mb-2">
        <div>
          <h2 class="bangers" style="font-size:1.8rem;margin-bottom:5px">${catIcon(ex.category)} ${ex.name}</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="tag" style="background:${diffColor(ex.difficulty)}18;color:${diffColor(ex.difficulty)};border:1px solid ${diffColor(ex.difficulty)}30">${ex.difficulty}</span>
            <span class="tag" style="background:rgba(255,255,255,.05);color:var(--muted)">${ex.equipment}</span>
            ${ex.muscles.map(m=>`<span class="tag" style="background:rgba(168,85,247,.1);color:#a855f7">${m}</span>`).join('')}
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div class="bangers" style="font-size:1.3rem;color:${color}">${ex.sets} × ${ex.reps}</div>
          <div style="font-size:.72rem;color:var(--dim)">sets × reps</div>
        </div>
      </div>
      <div style="display:flex;gap:4px;padding-bottom:10px;border-bottom:1px solid var(--border);margin-bottom:1rem">
        ${['overview','instructions','variations'].map(t=>`
        <button onclick="switchExTab('${exId}','${t}','${vid}')" style="background:${tab===t?'rgba(255,107,53,.15)':'transparent'};border:none;color:${tab===t?'#ff6b35':'var(--muted)'};padding:.38rem .9rem;border-radius:7px;font-weight:700;font-size:.82rem;cursor:pointer;text-transform:capitalize;transition:all .15s">${t}</button>`).join('')}
      </div>
      <div id="ex-tab-content">
        ${renderExTab(ex, tab)}
      </div>
    </div>
  </div>`;

  openModal(render(activeVideoId, activeTab));
  setCharMood('pumped');
  setTimeout(() => setCharMood('idle'), 2000);
}

window.switchExTab = function(exId, tab, vid) {
  const ex = EXERCISES.find(e => e.id === exId);
  const container = document.getElementById('ex-tab-content');
  if (container) container.innerHTML = renderExTab(ex, tab);
  document.querySelectorAll('[onclick*="switchExTab"]').forEach(b => {
    const isActive = b.getAttribute('onclick').includes(`'${tab}'`);
    b.style.background = isActive ? 'rgba(255,107,53,.15)' : 'transparent';
    b.style.color = isActive ? '#ff6b35' : 'var(--muted)';
  });
};

function renderExTab(ex, tab) {
  if (tab === 'overview') return `
    <p style="color:var(--muted);line-height:1.7;margin-bottom:1rem">${ex.desc}</p>
    <div class="g3">
      ${[{l:'Sets',v:ex.sets,i:'📋'},{l:'Reps',v:ex.reps,i:'🔁'},{l:'Rest',v:ex.rest+'s',i:'⏱️'}].map(s=>`
      <div style="background:rgba(255,255,255,.02);border:1px solid var(--border);border-radius:9px;padding:.7rem;text-align:center">
        <div style="font-size:1.1rem">${s.i}</div>
        <div class="bangers" style="font-size:1.5rem;color:var(--orange)">${s.v}</div>
        <div style="font-size:.72rem;color:var(--dim)">${s.l}</div>
      </div>`).join('')}
    </div>
    ${ex.tips ? `
    <div style="margin-top:1rem">
      <div style="font-size:.78rem;color:var(--dim);font-weight:700;margin-bottom:6px">PRO TIPS</div>
      ${ex.tips.map(t=>`<div style="display:flex;gap:.6rem;margin-bottom:5px"><span style="color:var(--orange);flex-shrink:0">→</span><span style="color:var(--muted);font-size:.83rem">${t}</span></div>`).join('')}
    </div>` : ''}`;

  if (tab === 'instructions') return `
    ${ex.tips ? ex.tips.map((step,i)=>`
    <div style="display:flex;gap:.9rem;align-items:flex-start;margin-bottom:.9rem">
      <div class="step-circle">${i+1}</div>
      <p style="color:var(--text);line-height:1.6;padding-top:4px">${step}</p>
    </div>`).join('') : '<p style="color:var(--muted)">No detailed instructions available.</p>'}`;

  if (tab === 'variations') return `
    ${ex.variations.map((v,i)=>`
    <div class="var-item" onclick="switchToVariation('${ex.id}','${v.videoId}')">
      <div>
        <div style="font-weight:800;font-size:.9rem">${v.name}</div>
        <div style="font-size:.73rem;color:var(--dim)">${v.sets}×${v.reps} · 🎯 ${v.target}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <span style="font-size:.72rem;color:var(--orange)">▶ Watch</span>
        <div style="width:8px;height:8px;border-radius:50%;background:rgba(255,107,53,.3)"></div>
      </div>
    </div>`).join('')}`;
  return '';
}

window.switchToVariation = function(exId, videoId) {
  openExerciseModal_withVideo(exId, videoId);
};

function openExerciseModal_withVideo(exId, videoId) {
  const ex = EXERCISES.find(e => e.id === exId);
  if (!ex) return;
  const color = categoryColor(ex.category);
  openModal(`
  <div class="modal" style="max-width:720px;padding:0;overflow:hidden">
    <div style="position:relative;background:#000;border-radius:20px 20px 0 0">
      <div class="yt-embed" style="border-radius:0;margin:0">
        <iframe src="https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe>
      </div>
      <button onclick="openExerciseModal('${exId}')" style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,.7);border:none;border-radius:20px;padding:4px 12px;color:white;font-size:.8rem;cursor:pointer">← Back</button>
      <button onclick="closeModal()" style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.7);border:none;border-radius:50%;width:34px;height:34px;color:white;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center">✕</button>
    </div>
    <div style="padding:1.5rem">
      <h3 class="bangers" style="font-size:1.5rem;margin-bottom:8px">${ex.name} — Variation</h3>
      <div style="font-size:.85rem;color:var(--muted)">
        ${ex.variations.find(v=>v.videoId===videoId)?.name || 'Variation'} —
        <span style="color:${color}">${ex.variations.find(v=>v.videoId===videoId)?.target || ''}</span>
      </div>
    </div>
  </div>`);
}

// ===== WORKOUT FUNCTIONS =====
function startPresetWorkout(idx) {
  const preset = PRESET_WORKOUTS[idx];
  const workout = {
    id: uuid(),
    name: preset.name,
    icon: preset.icon,
    exercises: preset.exercises,
    completed: false,
    createdAt: new Date().toISOString()
  };
  STATE.workouts.push(workout);
  save();
  startActiveWorkout(workout);
}

function startSavedWorkout(id) {
  const workout = STATE.workouts.find(w => w.id === id);
  if (workout) startActiveWorkout(workout);
}

function startActiveWorkout(workout) {
  STATE.activeWorkout = workout;
  STATE.activeWorkoutIdx = 0;
  STATE.activeSet = 1;
  renderActiveWorkoutModal();
  setCharMood('pumped');
}

function renderActiveWorkoutModal() {
  const w = STATE.activeWorkout;
  if (!w) return;
  const exIdx = STATE.activeWorkoutIdx;
  const ex = w.exercises[exIdx];
  if (!ex) { completeWorkout(); return; }
  const totalSets = w.exercises.reduce((s,e)=>s+(e.sets||1),0);
  const doneSets = w.exercises.slice(0,exIdx).reduce((s,e)=>s+(e.sets||1),0) + STATE.activeSet - 1;
  const pct = Math.round((doneSets/totalSets)*100);

  openModal(`
  <div class="modal active-workout-modal">
    <div class="flex-between mb-2">
      <div>
        <h2 class="bangers" style="font-size:1.4rem;color:var(--orange)">⚡ ${w.name}</h2>
        <div style="color:var(--muted);font-size:.82rem">Exercise ${exIdx+1}/${w.exercises.length} · Set ${STATE.activeSet}/${ex.sets||1}</div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="closeModal();STATE.activeWorkout=null">Exit</button>
    </div>

    <div style="margin-bottom:1.5rem">
      <div style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--dim);margin-bottom:4px"><span>Progress</span><span>${pct}%</span></div>
      <div class="power-bar"><div class="power-fill" style="width:${pct}%"></div></div>
    </div>

    <div style="background:rgba(255,107,53,.07);border:1px solid rgba(255,107,53,.2);border-radius:14px;padding:1.5rem;margin-bottom:1.5rem;text-align:center">
      <h3 class="bangers" style="font-size:2rem;margin-bottom:4px">${ex.name}</h3>
      <div class="bangers" style="font-size:3rem;color:var(--orange);line-height:1">SET ${STATE.activeSet}/${ex.sets||1}</div>
      <div style="color:var(--muted);margin-top:4px">Target: ${ex.reps} reps ${ex.weight>0?'@ '+ex.weight+'kg':'(bodyweight)'}</div>
    </div>

    <div class="set-tracker">
      <div class="set-group">
        <label>REPS COMPLETED</label>
        <div class="set-input-row">
          <button class="set-num-btn" onclick="adjInput('reps-inp',-1)">−</button>
          <input type="number" id="reps-inp" class="set-num-input" value="${ex.reps}" min="0" />
          <button class="set-num-btn" onclick="adjInput('reps-inp',1)">+</button>
        </div>
      </div>
      <div class="set-group">
        <label>WEIGHT (kg)</label>
        <div class="set-input-row">
          <button class="set-num-btn" onclick="adjInput('weight-inp',-2.5)">−</button>
          <input type="number" id="weight-inp" class="set-num-input" value="${ex.weight||0}" step="2.5" min="0" />
          <button class="set-num-btn" onclick="adjInput('weight-inp',2.5)">+</button>
        </div>
      </div>
    </div>

    <button class="btn btn-orange btn-block" style="font-size:1.05rem;padding:.85rem" onclick="completeSet()">
      ✓ SET COMPLETE — START REST!
    </button>

    ${w.exercises.length > exIdx+1 ? `
    <div style="margin-top:1.2rem">
      <div style="font-size:.75rem;color:var(--dim);font-weight:700;margin-bottom:6px">UP NEXT</div>
      ${w.exercises.slice(exIdx+1,exIdx+3).map(e=>`
      <div style="display:flex;justify-content:space-between;font-size:.82rem;color:var(--dim);padding:.4rem .6rem;background:rgba(255,255,255,.02);border-radius:7px;margin-bottom:4px">
        <span>${e.name}</span><span style="color:var(--muted);font-weight:700">${e.sets}×${e.reps}</span>
      </div>`).join('')}
    </div>` : ''}
  </div>`);
}

window.adjInput = function(id, delta) {
  const inp = document.getElementById(id);
  if (inp) inp.value = Math.max(0, parseFloat(inp.value||0) + delta);
};

window.completeSet = function() {
  const w = STATE.activeWorkout;
  const ex = w.exercises[STATE.activeWorkoutIdx];
  const reps = parseInt(document.getElementById('reps-inp')?.value || ex.reps);
  const weight = parseFloat(document.getElementById('weight-inp')?.value || 0);

  // Save PR if weight
  if (weight > 0) {
    const existing = STATE.prs.find(p => p.exId === ex.id);
    if (!existing || weight > existing.weight) {
      STATE.prs = STATE.prs.filter(p => p.exId !== ex.id);
      STATE.prs.push({ exId: ex.id, name: ex.name, weight, reps, date: today() });
      save();
    }
  }

  const restTime = ex.rest || 60;
  startTimer(restTime);
  setCharMood('pumped');
  setTimeout(() => setCharMood('idle'), 1000);

  if (STATE.activeSet < (ex.sets || 1)) {
    STATE.activeSet++;
  } else {
    STATE.activeWorkoutIdx++;
    STATE.activeSet = 1;
    if (STATE.activeWorkoutIdx >= w.exercises.length) {
      clearInterval(STATE.restTimerInterval);
      document.getElementById('rest-timer')?.classList.add('hidden');
      completeWorkout();
      return;
    }
  }
  renderActiveWorkoutModal();
};

function completeWorkout() {
  const w = STATE.activeWorkout;
  if (!w) return;
  const idx = STATE.workouts.findIndex(wk => wk.id === w.id);
  if (idx !== -1) {
    STATE.workouts[idx].completed = true;
    STATE.workouts[idx].completedAt = new Date().toISOString();
    save();
  }

  setCharMood('celebrating');
  confetti(25);
  setTimeout(() => setCharMood('idle'), 4000);

  openModal(`
  <div class="modal" style="text-align:center;padding:2.5rem">
    <div style="font-size:4.5rem;margin-bottom:1rem;animation:bounce .6s ease-in-out infinite">🏆</div>
    <h2 class="bangers gradient-text" style="font-size:2.8rem;margin-bottom:.5rem">WORKOUT COMPLETE!</h2>
    <p style="color:var(--muted);margin-bottom:1.5rem">You crushed ${w.exercises.length} exercises!<br>Power level increased! Keep it up, warrior!</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem">
      ${[
        {icon:'🏋️',v:w.exercises.length,l:'Exercises'},
        {icon:'🔁',v:w.exercises.reduce((s,e)=>s+(e.sets||1),0),l:'Total Sets'},
        {icon:'⚡',v:STATE.workouts.filter(wk=>wk.completed).length,l:'Total Workouts'},
      ].map(s=>`
      <div style="background:rgba(255,107,53,.07);border:1px solid rgba(255,107,53,.18);border-radius:10px;padding:.8rem">
        <div style="font-size:1.4rem">${s.icon}</div>
        <div class="bangers" style="font-size:1.6rem;color:var(--orange)">${s.v}</div>
        <div style="font-size:.72rem;color:var(--dim)">${s.l}</div>
      </div>`).join('')}
    </div>
    <button class="btn btn-orange btn-block" style="font-size:1.1rem" onclick="closeModal();STATE.activeWorkout=null;navigate('workouts')">⚡ CLAIM YOUR GAINS!</button>
  </div>`);
}

function openCreateWorkout() {
  openModal(`
  <div class="modal">
    <div class="flex-between mb-3">
      <h2 class="bangers" style="font-size:1.8rem;color:var(--orange)">⚡ CREATE WORKOUT</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <input id="new-workout-name" placeholder="Workout name (e.g. Monday Push Day)" class="mb-3" />
    <div style="font-size:.82rem;color:var(--dim);font-weight:700;margin-bottom:8px">OR LOAD A PRESET:</div>
    ${PRESET_WORKOUTS.map((p,i)=>`
    <button onclick="loadPresetAndSave(${i})" style="display:block;width:100%;background:rgba(255,255,255,.02);border:1px solid var(--border);color:var(--text);padding:.7rem 1rem;border-radius:9px;margin-bottom:5px;cursor:pointer;text-align:left;font-weight:700;font-size:.88rem;transition:all .15s" onmouseenter="this.style.borderColor='rgba(255,107,53,.35)'" onmouseleave="this.style.borderColor='var(--border)'">
      ${p.icon} ${p.name}
    </button>`).join('')}
    <div style="display:flex;gap:8px;margin-top:1rem">
      <button class="btn btn-orange" style="flex:1;justify-content:center" onclick="saveEmptyWorkout()">Create Empty</button>
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    </div>
  </div>`);
}

window.loadPresetAndSave = function(idx) {
  startPresetWorkout(idx);
};

window.saveEmptyWorkout = function() {
  const name = document.getElementById('new-workout-name')?.value || 'Custom Workout';
  const workout = { id: uuid(), name, exercises: [], completed: false, createdAt: new Date().toISOString() };
  STATE.workouts.push(workout);
  save();
  closeModal();
  navigate('workouts');
};

window.deleteWorkout = function(id) {
  STATE.workouts = STATE.workouts.filter(w => w.id !== id);
  save();
  navigate('workouts');
};

// ===== DIET FUNCTIONS =====
function openDietModal(dietId) {
  const d = DIETS.find(x => x.id === dietId);
  if (!d) return;
  const todayLogs = STATE.dietLogs.filter(l => l.date === today() && l.dietId === dietId);
  const todayCal = todayLogs.reduce((s,l)=>s+(l.calories||0),0);

  openModal(`
  <div class="modal" style="max-width:700px;padding:0;overflow:hidden">
    <div style="background:linear-gradient(135deg,${d.color}1a,transparent);border-bottom:1px solid ${d.color}28;padding:1.5rem 2rem">
      <button onclick="closeModal()" style="float:right;background:none;border:none;color:var(--muted);font-size:1.3rem;cursor:pointer">✕</button>
      <div style="font-size:3rem;margin-bottom:4px">${d.icon}</div>
      <h2 class="bangers" style="font-size:2rem">${d.name}</h2>
      <p style="color:var(--muted);font-size:.88rem">${d.goal}</p>
      <div style="display:flex;gap:1.5rem;margin-top:1rem;flex-wrap:wrap">
        ${[{l:`${d.calories} kcal`,s:'Daily Calories',c:d.color},{l:`${d.macros.protein}g`,s:'Protein',c:'#ff6b35'},{l:`${d.macros.carbs}g`,s:'Carbs',c:'#eab308'},{l:`${d.macros.fat}g`,s:'Fat',c:'#a855f7'}].map(m=>`
        <div style="text-align:center"><div class="bangers" style="font-size:1.4rem;color:${m.c}">${m.l}</div><div style="font-size:.68rem;color:var(--dim)">${m.s}</div></div>`).join('')}
      </div>
      ${todayCal>0?`
      <div style="margin-top:1rem">
        <div style="font-size:.75rem;color:var(--muted);margin-bottom:3px">TODAY: ${todayCal} / ${d.calories} kcal</div>
        <div class="mbar"><div class="mbar-fill" style="width:${Math.min(todayCal/d.calories*100,100)}%;background:${d.color}"></div></div>
      </div>`:''}
    </div>
    <div style="padding:1.5rem 2rem;max-height:60vh;overflow-y:auto">
      <h3 class="bangers mb-2" style="font-size:1.2rem">🍽️ DAILY MEAL SCHEDULE</h3>
      ${d.meals.map((meal,i)=>{
        const logged = todayLogs.some(l=>l.mealName===meal.name);
        return `
        <div style="background:${logged?d.color+'0d':'rgba(255,255,255,.02)'};border:1px solid ${logged?d.color+'33':'var(--border)'};border-radius:11px;margin-bottom:.7rem;overflow:hidden">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:.8rem 1rem;cursor:pointer" onclick="toggleMealDetail('meal-${i}')">
            <div>
              <div style="font-weight:800;color:${logged?d.color:'var(--text)'};font-size:.88rem">${logged?'✓ ':''}<span style="font-size:1rem">${meal.icon}</span> ${meal.name}</div>
              <div style="font-size:.72rem;color:var(--dim)">${meal.foods.length} foods · ${meal.calories} kcal</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              ${!logged?`<button class="btn btn-sm" style="background:${d.color}18;color:${d.color};border:1px solid ${d.color}33;padding:.25rem .7rem" onclick="event.stopPropagation();logMeal('${dietId}','${meal.name}',${meal.calories})">✓ Log</button>`:''}
              <span id="arrow-meal-${i}" style="color:var(--dim)">▼</span>
            </div>
          </div>
          <div id="meal-${i}" style="display:none;padding:0 1rem 1rem">
            <table><thead><tr>${['Food','Amount','Cal','Protein','Carbs','Fat'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>
              ${meal.foods.map(f=>`<tr>
                <td style="color:var(--text);font-weight:600">${f.name}</td>
                <td style="color:var(--muted)">${f.amount}</td>
                <td style="color:${d.color};font-weight:700">${f.cal}</td>
                <td style="color:#ff6b35">${f.p}g</td>
                <td style="color:#eab308">${f.c}g</td>
                <td style="color:#a855f7">${f.f}g</td>
              </tr>`).join('')}
            </tbody></table>
          </div>
        </div>`;
      }).join('')}

      <div class="sep"></div>
      <h3 class="bangers mb-2" style="font-size:1.2rem">💡 PRO TIPS</h3>
      ${d.tips.map(t=>`<div style="display:flex;gap:.6rem;margin-bottom:.4rem"><span style="color:${d.color};flex-shrink:0">→</span><span style="color:var(--muted);font-size:.83rem">${t}</span></div>`).join('')}

      <div class="sep"></div>
      <h3 class="bangers mb-2" style="font-size:1.2rem">💊 SUPPLEMENTS</h3>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:1rem">
        ${d.supplements.map(s=>`<span class="tag" style="background:${d.color}15;color:${d.color};border:1px solid ${d.color}28;padding:.25rem .7rem">💊 ${s}</span>`).join('')}
      </div>

      <h3 class="bangers mb-2" style="font-size:1.2rem">🚫 FOODS TO AVOID</h3>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${d.avoid.map(f=>`<span class="tag" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);padding:.25rem .7rem">✗ ${f}</span>`).join('')}
      </div>
    </div>
  </div>`);
}

window.toggleMealDetail = function(id) {
  const el = document.getElementById(id);
  const arrow = document.getElementById('arrow-' + id);
  if (el) { el.style.display = el.style.display === 'none' ? 'block' : 'none'; }
  if (arrow) arrow.textContent = el.style.display === 'none' ? '▼' : '▲';
};

window.logMeal = function(dietId, mealName, calories) {
  STATE.dietLogs.push({ id: uuid(), dietId, mealName, calories, date: today(), ts: new Date().toISOString() });
  save();
  setCharMood('eating');
  setTimeout(() => setCharMood('idle'), 2000);
  openDietModal(dietId);
};

// ===== PROGRESS FUNCTIONS =====
function openLogStats() {
  openModal(`
  <div class="modal">
    <div class="flex-between mb-3">
      <h2 class="bangers" style="font-size:1.8rem;color:var(--orange)">📏 LOG TODAY'S STATS</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="g2" style="gap:.9rem;margin-bottom:1rem">
      ${[
        {id:'stat-weight',l:'Weight (kg)',ph:'75.5'},
        {id:'stat-bf',l:'Body Fat (%)',ph:'18.0'},
        {id:'stat-chest',l:'Chest (cm)',ph:'100'},
        {id:'stat-waist',l:'Waist (cm)',ph:'82'},
        {id:'stat-hips',l:'Hips (cm)',ph:'95'},
        {id:'stat-arms',l:'Arms (cm)',ph:'38'},
        {id:'stat-thighs',l:'Thighs (cm)',ph:'55'},
      ].map(f=>`
      <div>
        <label style="display:block;color:var(--muted);font-size:.78rem;font-weight:700;margin-bottom:4px">${f.l}</label>
        <input type="number" step="0.1" id="${f.id}" placeholder="${f.ph}" />
      </div>`).join('')}
    </div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-orange" style="flex:1;justify-content:center" onclick="saveStats()">⚡ SAVE STATS</button>
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    </div>
  </div>`);
}

window.saveStats = function() {
  const g = id => { const el = document.getElementById(id); return el?.value ? parseFloat(el.value) : null; };
  const entry = {
    id: uuid(), date: today(), ts: new Date().toISOString(),
    weight: g('stat-weight'), body_fat: g('stat-bf'),
    chest: g('stat-chest'), waist: g('stat-waist'),
    hips: g('stat-hips'), arms: g('stat-arms'), thighs: g('stat-thighs')
  };
  STATE.bodyStats.push(entry);
  save();
  closeModal();
  setCharMood('celebrating');
  confetti(15);
  setTimeout(() => setCharMood('idle'), 3000);
  navigate('progress');
};

function openEditProfile() {
  openModal(`
  <div class="modal">
    <div class="flex-between mb-3">
      <h2 class="bangers" style="font-size:1.8rem;color:#a855f7">⚡ WARRIOR PROFILE</h2>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button>
    </div>
    ${[
      {id:'p-name',l:'Warrior Name',ph:'Your Warrior Name',type:'text'},
      {id:'p-age',l:'Age',ph:'22',type:'number'},
      {id:'p-weight',l:'Starting Weight (kg)',ph:'75',type:'number'},
      {id:'p-height',l:'Height (cm)',ph:'178',type:'number'},
    ].map(f=>`
    <div style="margin-bottom:.9rem">
      <label style="display:block;color:var(--muted);font-size:.78rem;font-weight:700;margin-bottom:4px">${f.l}</label>
      <input type="${f.type}" id="${f.id}" placeholder="${f.ph}" value="${STATE.profile[f.id.slice(2)]||''}" />
    </div>`).join('')}
    <div style="margin-bottom:1rem">
      <label style="display:block;color:var(--muted);font-size:.78rem;font-weight:700;margin-bottom:4px">PRIMARY GOAL</label>
      <select id="p-goal">
        <option value="build_muscle" ${STATE.profile.goal==='build_muscle'?'selected':''}>🏋️ Build Muscle</option>
        <option value="lose_fat" ${STATE.profile.goal==='lose_fat'?'selected':''}>🔥 Lose Fat</option>
        <option value="maintain" ${STATE.profile.goal==='maintain'?'selected':''}>⚖️ Maintain</option>
        <option value="athletic_performance" ${STATE.profile.goal==='athletic_performance'?'selected':''}>⚡ Athletic Performance</option>
        <option value="general_fitness" ${STATE.profile.goal==='general_fitness'?'selected':''}>💪 General Fitness</option>
      </select>
    </div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-purple" style="flex:1;justify-content:center" onclick="saveProfile()">💾 SAVE PROFILE</button>
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    </div>
  </div>`);
}

window.saveProfile = function() {
  STATE.profile = {
    name: document.getElementById('p-name')?.value || STATE.profile.name,
    age: parseInt(document.getElementById('p-age')?.value) || STATE.profile.age,
    weight: parseFloat(document.getElementById('p-weight')?.value) || STATE.profile.weight,
    height: parseFloat(document.getElementById('p-height')?.value) || STATE.profile.height,
    goal: document.getElementById('p-goal')?.value || STATE.profile.goal,
  };
  save();
  closeModal();
  document.getElementById('warrior-level').textContent = STATE.profile.name?.toUpperCase() || 'WARRIOR';
  navigate('progress');
};

window.toggleMission = function(el) {
  const dot = el.querySelector('div:last-child');
  if (dot && dot.textContent === 'Pending') {
    dot.textContent = '✓ Complete';
    const title = el.querySelector('div:first-child');
    if (title) { title.style.textDecoration = 'line-through'; }
    el.style.background = 'rgba(34,197,94,.08)';
    el.style.borderColor = 'rgba(34,197,94,.3)';
  }
};

// ===== BOOT =====
window.cancelTimer = cancelTimer;
window.openExerciseModal = openExerciseModal;
window.openDietModal = openDietModal;
window.openLogStats = openLogStats;
window.openEditProfile = openEditProfile;
window.startPresetWorkout = startPresetWorkout;
window.startSavedWorkout = startSavedWorkout;
window.openCreateWorkout = openCreateWorkout;
window.navigate = navigate;
window.closeModal = closeModal;
window.refreshExercises = refreshExercises;
window.toggleCharTip = toggleCharTip;
window.confetti = confetti;
window.nextChar = nextChar;
window.prevChar = prevChar;
window.STATE = STATE;

// Init warrior level
document.getElementById('warrior-level').textContent = (STATE.profile.name || 'WARRIOR').toUpperCase();

// Render initial character
renderChar(STATE.currentCharIdx, 'idle');

// Render first page
navigate('dashboard');
