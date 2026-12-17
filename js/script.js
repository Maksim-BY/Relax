// 1. База ваших плейлистов и ссылок на mp3-файлы
const tracks = [
    { title: "Moonnight & Elles De Graaf - Sunset Kindness", src: "../audio/Moonnight & Elles De Graaf - Sunset Kindness.mp3" },
    { title: "ATB - Let u go", src: "../audio/ATB - Let u go.mp3" },
    { title: "Rayan Myers - Equilibrium", src: "../audio/Rayan Myers - Equilibrium.mp3" },
    { title: "Rayan Myers - Attraction", src: "../audio/Rayan Myers - Attraction.mp3" },
    { title: "ATB - My everything", src: "../audio/ATB - My everything.mp3" },
    { title: "Rayan Myers - Be patient", src: "../audio/Rayan Myers - Be patient.mp3" },
    { title: "ATB - The autumn leaves", src: "../audio/ATB - The autumn leaves.mp3" },
    { title: "Rayan Myers - Night silence", src: "../audio/Rayan Myers - Night silence.mp3" },
    { title: "Rayan Myers - Believe in love", src: "../audio/Rayan Myers - Believe in love.mp3" },    
    { title: "Aurosonic - All i need", src: "../audio/Aurosonic - All i need.mp3" },
    { title: "Rayan Myers - Expectation", src: "../audio/Rayan Myers - Expectation.mp3" },
    { title: "Rayan Myers - Wedding of souls", src: "../audio/Rayan Myers - Wedding of souls.mp3" },
    { title: "Rayan Myers - Purple night", src: "../audio/Rayan Myers - Purple night.mp3" },
    { title: "Rayan Myers - Change your mind", src: "../audio/Rayan Myers - Change your mind.mp3" },
    { title: "Rayan Myers - Sunrise", src: "../audio/Rayan Myers - Sunrise.mp3" },
    { title: "Seven24 &R.I.B. & MAA - Frozen", src: "../audio/Seven24 &R.I.B. & MAA - Frozen.mp3" },
    { title: "MAA - Elasia", src: "../audio/MAA - Elasia.mp3" },
    { title: "Rayan Myers - Stay with me", src: "../audio/Rayan Myers - Stay with me.mp3" },
    { title: "Rayan Myers - Breath of the soul", src: "../audio/Rayan Myers - Breath of the soul.mp3" },
    { title: "Ana Criado - Vulnerable", src: "../audio/Ana Criado - Vulnerable.mp3" },
    { title: "Rayan Myers - Right here waiting", src: "../audio/Rayan Myers - Right here waiting.mp3" },
    { title: "Rayan Myers - Calling for you", src: "../audio/Rayan Myers - Calling for you.mp3" },
    { title: "Lukas Termena - Goodbye", src: "../audio/Lukas Termena - Goodbye.mp3" },
    { title: "Rayan Myers - Somebody i could be", src: "../audio/Rayan Myers - Somebody i could be.mp3" },
    { title: "Denis Kenzo - Lullaby", src: "../audio/Denis Kenzo - Lullaby.mp3" },
    { title: "Bliss - Kissing", src: "../audio/Bliss - Kissing.mp3" },
    { title: "Rayan Myers - Set me free", src: "../audio/Rayan Myers - Set me free.mp3" },
    { title: "Rayan Myers - Destruction", src: "../audio/Rayan Myers - Destruction.mp3" },
    { title: "Blut Own - 100 million     light years", src: "../audio/Blut Own - 100 million light years.mp3" },
    { title: "Chris Wonderful - With you forever", src: "../audio/Chris Wonderful - With you forever.mp3" },
    { title: "Coastline - Adriatic sea", src: "../audio/Coastline - Adriatic sea.mp3" },
    { title: "Rayan Myers - Pleasant calmness", src: "../audio/Rayan Myers - Pleasant calmness.mp3" },
    { title: "Seven24 & S.A.T. & Angel Falls - Rescue me", src: "../audio/Seven24 & S.A.T. & Angel Falls - Rescue me.mp3" },
    { title: "Rayan Myers - Regret", src: "../audio/Rayan Myers - Regret.mp3" },
    { title: "Cymatics - Beauty of the ocean", src: "../audio/Cymatics - Beauty of the ocean.mp3" },
    { title: "Evan London - Desire", src: "../audio/Evan London - Desire.mp3" },
    { title: "Green Sun - Oxygen 14", src: "../audio/Green Sun - Oxygen 14.mp3" },
    { title: "Aurosonic - Open your eyes", src: "../audio/Aurosonic - Open your eyes.mp3" },
    { title: "Hammock - Let the water wash away your sins", src: "../audio/Hammock - Let the water wash away your sins.mp3" },
    { title: "Aurosonic & Neev Kennedy - Now i see", src: "../audio/Aurosonic & Neev Kennedy - Now i see.mp3" },
    { title: "Roman Messer & Betsie  Larkin - Unite", src: "../audio/Roman Messer & Betsie  Larkin - Unite.mp3" },
    { title: "Natune - Come to me", src: "../audio/Natune - Come to me.mp3" },
    { title: "Steven Liquid - Golden Summer", src: "../audio/Steven Liquid - Golden Summer.mp3" },
    { title: "R.I.B. - The sky", src: "../audio/R.I.B. - The sky.mp3" },
    { title: "Rayan Myers - With you", src: "../audio/Rayan Myers - With you.mp3" },
    { title: "Aurosonic & Sarah Lunn & Яна Чернышева - This imaginary love", src: "../audio/Aurosonic & Sarah Lunn & Яна Чернышева - This imaginary love.mp3" },
    { title: "Rayan Myers - Travel in the sky", src: "../audio/Rayan Myers - Travel in the sky.mp3" },
    { title: "Super8 & Tab - Free love", src: "../audio/Super8 & Tab - Free love.mp3" },
    { title: "Rayan Myers - Skyline", src: "../audio/Rayan Myers - Skyline.mp3" },
    { title: "Rayan Myers - Waiting for you", src: "../audio/Rayan Myers - Waiting for you.mp3" },
    { title: "Rayan Myers - Shamed", src: "../audio/Rayan Myers - Shamed.mp3" },
    { title: "Rayan Myers - For you", src: "../audio/Rayan Myers - For you.mp3" },
    { title: "Ryan Farish - Time between", src: "../audio/Ryan Farish - Time between.mp3" },
    { title: "Rayan Myers - Warm heart", src: "../audio/Rayan Myers - Warm heart.mp3" },
    { title: "Rayan Myers - Ain`t no stopping us now", src: "../audio/Rayan Myers - Ain`t no stopping us now.mp3" },
    { title: "Rayan Myers - Disengagement", src: "../audio/Rayan Myers - Disengagement.mp3" },
    { title: "Angelo-K & Rayan Myers - Whatever you need", src: "../audio/Angelo-K & Rayan Myers - Whatever you need.mp3" },
    { title: "Schiller - Tired", src: "../audio/Schiller - Tired.mp3" },
    { title: "Rayan Myers - Fire & ice", src: "../audio/Rayan Myers - Fire & ice.mp3" },
    { title: "Rayan Myers - Belive in yourself", src: "../audio/Rayan Myers - Belive in yourself.mp3" },
    { title: "Space Rockerz & Ellie Lawson - Under the same sky", src: "../audio/Space Rockerz & Ellie Lawson - Under the same sky.mp3" },
    { title: "Rayan Myers - Because now is not then", src: "../audio/Rayan Myers - Because now is not then.mp3" },
    { title: "Sunlounger - A balearic dinner", src: "../audio/Sunlounger - A balearic dinner.mp3" },
    { title: "Above and Beyond - Good For Me", src: "../audio/Above and Beyond - Good For Me.mp3" },
    { title: "Bluesolar - Believe in me", src: "../audio/Bluesolar - Believe in me.mp3" },
    { title: "Ears Of Light - Life", src: "../audio/Ears Of Light - Life.mp3" },
    { title: "Rayan Myers - Dreams", src: "../audio/Rayan Myers - Dreams.mp3" },
    { title: "Rayan Myers - Invulnerability", src: "../audio/Rayan Myers - Invulnerability.mp3" },
    { title: "Tenishia and Ana Criado - Ever true", src: "../audio/Tenishia and Ana Criado - Ever true.mp3" },
    { title: "Tritonal & Christina Soto - Piercing quiet", src: "../audio/Tritonal & Christina Soto - Piercing quiet.mp3" },
    { title: "Rayan Myers - Saturation", src: "../audio/Rayan Myers - Saturation.mp3" },
    { title: "Rayan Myers - Serenity", src: "../audio/Rayan Myers - Serenity.mp3" },
    { title: "Rayan Myers - Sincere healing", src: "../audio/Rayan Myers - Sincere healing.mp3" },
    { title: "Rayan Myers - I`m frozen", src: "../audio/Rayan Myers - I`m frozen.mp3" },
    { title: "Rayan Myers - Yearning", src: "../audio/Rayan Myers - Yearning.mp3" },
    { title: "Rayan Myers - Just a fool", src: "../audio/Rayan Myers - Just a fool.mp3" },
    { title: "Velvet Girl & Colin Replay - Show me the way", src: "../audio/Velvet Girl & Colin Replay - Show me the way.mp3" },
    { title: "Rayan Myers - Softness", src: "../audio/Rayan Myers - Softness.mp3" },
    { title: "Rayan Myers - Ineffable", src: "../audio/Rayan Myers - Ineffable.mp3" },
    { title: "Rayan Myers - You are my home", src: "../audio/Rayan Myers - You are my home.mp3" },
    { title: "Rayan Myers - Prayer voice", src: "../audio/Rayan Myers - Prayer voice.mp3" },
    { title: "Rayan Myers - Soft touch", src: "../audio/Rayan Myers - Soft touch.mp3" },
    { title: "Rayan Myers - Denouement", src: "../audio/Rayan Myers - Denouement.mp3" },
    { title: "Rayan Myers - The beginning", src: "../audio/Rayan Myers - The beginning.mp3" },
    { title: "Rayan Myers - Spiritual elevation", src: "../audio/Rayan Myers - Spiritual elevation.mp3" },
    { title: "Rayan Myers - Love devotion", src: "../audio/Rayan Myers - Love devotion.mp3" },
    { title: "Seven24 & R.I.B - Forever", src: "../audio/Seven24 & R.I.B - Forever.mp3" },
    { title: "Rayan Myers - The journey", src: "../audio/Rayan Myers - The journey.mp3" },
    { title: "Rayan Myers & Bryan Milton - Light within us", src: "../audio/Rayan Myers & Bryan Milton - Light within us.mp3" },
    { title: "Rayan Myers - Cry soul", src: "../audio/Rayan Myers - Cry soul.mp3" },
];




// 2. Логика плеера
const audioPlayer = document.getElementById('audio-player');
const trackListEl = document.getElementById('track-list');
const shuffleBtn = document.getElementById('shuffle-btn');

let currentTrackIndex = 0;
let isShuffle = false;

// Переключение режима перемешивания
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
});

// Отрисовываем список треков
function renderTracks() {
    trackListEl.innerHTML = '';

    tracks.forEach((track, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${track.title}`;
        if (index === currentTrackIndex) li.classList.add('playing');
        li.onclick = () => playTrack(index);
        trackListEl.appendChild(li);
    });
}

// Функция для работы в фоне и на экране блокировки (Media Session API)
function updateMediaSession(track) {
    if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: track.title,
            artist: 'Мой плейлист', // Можете поменять на своё название
            // artwork: [{ src: 'cover.jpg', sizes: '512x512', type: 'image/jpeg' }] // Если есть обложка
        });

        navigator.mediaSession.setActionHandler('play', () => {
            audioPlayer.play();
        });

        navigator.mediaSession.setActionHandler('pause', () => {
            audioPlayer.pause();
        });

        navigator.mediaSession.setActionHandler('nexttrack', () => {
            playNextTrack();
        });

        navigator.mediaSession.setActionHandler('previoustrack', () => {
            playPrevTrack();
        });
    }
}

// Запуск конкретного трека
function playTrack(index) {
    currentTrackIndex = index;
    audioPlayer.src = tracks[index].src;
    
    audioPlayer.play().then(() => {
        updateMediaSession(tracks[index]);
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = 'playing';
        }
    }).catch(err => console.log('Ошибка воспроизведения:', err));
    
    renderTracks();
}

// Переключение на следующий трек (вынесли в отдельную функцию)
function playNextTrack() {
    if (isShuffle) {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * tracks.length);
        } while (randomIndex === currentTrackIndex && tracks.length > 1);

        playTrack(randomIndex);
    } else {
        if (currentTrackIndex + 1 < tracks.length) {
            playTrack(currentTrackIndex + 1);
        } else {
            playTrack(0);
        }
    }
}

// Переключение на предыдущий трек (для кнопок на экране блокировки)
function playPrevTrack() {
    if (currentTrackIndex - 1 >= 0) {
        playTrack(currentTrackIndex - 1);
    } else {
        playTrack(tracks.length - 1);
    }
}

// Когда песня закончилась, запускаем следующую
audioPlayer.addEventListener('ended', playNextTrack);

// Инициализация при загрузке страницы
renderTracks();
audioPlayer.src = tracks[0].src;




const equalizerEl = document.getElementById('equalizer');
const BAR_COUNT = 30; // Количество полосок (можно поменять)

// Создаём полоски внутри контейнера
const bars = [];
for (let i = 0; i < BAR_COUNT; i++) {
  const bar = document.createElement('span');
  equalizerEl.appendChild(bar);
  bars.push(bar);
}

let audioCtx;
let analyser;
let dataArray;
let isInitialized = false;

// Инициализация Web Audio API (вызывается один раз при первом клике на Play)
function initVisualizer() {
  if (isInitialized) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  audioCtx = new AudioContext();

  const source = audioCtx.createMediaElementSource(audioPlayer);
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 64; // Размер выборки частот (даёт 32 частотных диапазона)

  source.connect(analyser);
  analyser.connect(audioCtx.destination);

  dataArray = new Uint8Array(analyser.frequencyBinCount);
  isInitialized = true;
}

// Цикл отрисовки кадров
function renderVisualizer() {
  requestAnimationFrame(renderVisualizer);

  if (audioPlayer.paused || audioPlayer.ended) {
    // Плавно опускаем полоски на паузе
    bars.forEach(bar => (bar.style.height = '4px'));
    return;
  }

  analyser.getByteFrequencyData(dataArray);

  for (let i = 0; i < BAR_COUNT; i++) {
    // Берём первые 16-20 частотных полос (в них сосредоточена основная музыкальная энергия)
    const value = dataArray[i] || 0;
    // Переводим значение (0..255) в высоту (от 4px до 24px)
    const height = Math.max(4, (value / 255) * 24);
    bars[i].style.height = `${height}px`;
  }
}

// Запуск при воспроизведении
audioPlayer.addEventListener('play', () => {
  initVisualizer();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  renderVisualizer();
});
