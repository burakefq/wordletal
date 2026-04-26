const firebaseConfig = {
  apiKey: "AIzaSyArnAJyxGTDjSOh9-7ClC6V4zgKxVXurvQ",
  authDomain: "tubitakwordle.firebaseapp.com",
  databaseURL: "https://tubitakwordle-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tubitakwordle",
  storageBucket: "tubitakwordle.firebasestorage.app",
  messagingSenderId: "271555235828",
  appId: "1:271555235828:web:867652cda357ae40f933a1"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

const turkishMap = {
    'a': 'A', 'b': 'B', 'c': 'C', 'ç': 'Ç', 'Ç': 'Ç',
    'd': 'D', 'e': 'E', 'f': 'F', 'g': 'G', 'ğ': 'Ğ', 'Ğ': 'Ğ',
    'h': 'H', 'i': 'İ', 'ı': 'I', 'İ': 'İ', 'I': 'I',
    'j': 'J', 'k': 'K', 'l': 'L', 'm': 'M', 'n': 'N',
    'o': 'O', 'ö': 'Ö', 'Ö': 'Ö', 'p': 'P', 'r': 'R',
    's': 'S', 'ş': 'Ş', 'Ş': 'Ş', 't': 'T', 'u': 'U',
    'ü': 'Ü', 'Ü': 'Ü', 'v': 'V', 'y': 'Y', 'z': 'Z',
    'A': 'A', 'B': 'B', 'C': 'C', 'D': 'D', 'E': 'E',
    'F': 'F', 'G': 'G', 'H': 'H', 'J': 'J', 'K': 'K',
    'L': 'L', 'M': 'M', 'N': 'N', 'O': 'O', 'P': 'P',
    'R': 'R', 'S': 'S', 'T': 'T', 'U': 'U', 'V': 'V',
    'Y': 'Y', 'Z': 'Z'
};

const rawWordPool = [
    { word: "EFES", info: "Antik dünyanın merkezi, Selçuk'un kalbi." },
    { word: "İZMİR", info: "Ege'nin incisi, özgürlüğün şehri." },
    { word: "URLA", info: "Bağ yolları ve Necati Cumalı'nın ilham kaynağı." },
    { word: "FOÇA", info: "Siren Kayalıkları'nın masalsı evi." },
    { word: "BOYOZ", info: "İzmir mutfağına Sefarad kültüründen miras." },
    { word: "KORDON", info: "Gün batımının edebi durağı." },
    { word: "GEVREK", info: "Sokak lezzetlerinin İzmirli ismi." },
    { word: "ATTILA", info: "Mavi gözlü dev şair; Attilâ İlhan." },
    { word: "HALİD", info: "Modern romanın babası Halid Ziya." },
    { word: "ASANSOR", info: "Dario Moreno'nun tarihi tınısı." },
    { word: "BASMANE", info: "Tarihi tren garı ve eski İzmir dokusu." },
    { word: "SAAT", info: "Konak Meydanı'nın zamana direnen simgesi." },
    { word: "ALSANCAK", info: "İzmir'in modern ruhu; kültür ve sanatın buluşma noktası." },
    { word: "PASAPORT", info: "İzmir'in denize açılan kapısı; tarihi iskele semti." },
    { word: "GÜZELYALİ", info: "Körfezin sakin kıyısında bir İzmir yakası." },
    { word: "MELTEM", info: "Ege'nin serinleten yaz rüzgarı; İzmir'in nefesi." },
    { word: "DENİZ", info: "İzmir şiirinin en sadık imgesi; her şairin sığınağı." },
    { word: "CAHİT KÜLEBİ", info: "Yurt sevgisini yalın bir dille işleyen Türk şairi." },
    { word: "VAPUR", info: "Körfezi aşan zaman; İzmirlinin günlük yolculuğu." },
    { word: "GEMİ", info: "Liman şehri İzmir'in simgesi; umuda açılan yelken." },
    { word: "SEMBOL", info: "Saat Kulesi'nden Kordon'a İzmir'in ikonik imgeleri." },
    { word: "BETİMLEME", info: "Edebi anlatımın temel taşı; İzmir'i söze dökmek." },
    { word: "TARİH", info: "İzmir; katman katman medeniyetleri barındıran kadim şehir." },
    { word: "BALIKÇI", info: "Sabah ışığında ağ çeken; Körfez'in sessiz kahramanı." },
    { word: "DENEME", info: "Türk edebiyatında İzmir'i anlatan düşüncenin serbest formu." },
    { word: "ROMAN", info: "Halid Ziya'dan Necati Cumalı'ya İzmir'i anlatan büyük form." },
    { word: "TELEFERİK", info: "Kadifekale'ye uzanan metalik yolculuk." },
    { word: "SOKAK", info: "Kemeraltı'nın labirenti; edebiyatın en canlı sahnesi." },
    { word: "GÖZTEPE", info: "İzmir'in kültürel semti; stadı ve çınarlarıyla." },
    { word: "EDİP CANSEVER", info: "Varoluşçu şiirin ustası; İzmir doğumlu büyük şair." },
    { word: "İMBAT", info: "Denizden gelen serinlik; İzmir yazlarının imzası." },
    { word: "LİMAN", info: "İzmir'in ticari ve edebi kimliğinin kalbi." },
    { word: "RÜZGAR", info: "Ege'nin özgür sesi; şairlerin en sevdiği doğa imgesi." },
    { word: "ACI TÜTÜN", info: "Necati Cumalı'nın İzmir'i anlatan ölümsüz romanı." },
    { word: "TÜTÜN ZAMANI", info: "Cumalı'nın Urla'yı konu alan edebi şaheserlerinden." },
    { word: "KONAK", info: "İzmir'in yüreği; tarihin ve gündeliğin kesiştiği meydan." },
    { word: "SAAT KULESİ", info: "Konak'ın zamana meydan okuyan Osmanlı mirası." },
    { word: "NECATİ CUMALI", info: "Urla'yı edebiyata taşıyan İzmir'in büyük kalemi." },
    { word: "HALİT ZİYA", info: "Aşk-ı Memnu'nun yazarı; modern Türk romanının kurucusu." },
    { word: "NAZIM HİKMET", info: "İzmir'i şiirleştiren; Türkçenin en büyük lirik şairi." },
    { word: "KARŞIYAKA", info: "Körfezin karşı yakası; vapurla geçilen huzurlu semt." },
    { word: "KURTULUŞ", info: "9 Eylül 1922; İzmir'in ateşten yeniden doğuşu." },
    { word: "BAYRAKLI", info: "İzmir'in yükselen semti; kentin geleceğe uzanan yüzü." },
    { word: "TURGUT UYAR", info: "İkinci Yeni'nin öncüsü; karanlığı şiire dönüştüren ses." },
    { word: "EGE BÖLGESİ", info: "Zeytinin, üzümün ve şiirin anavatanı." },
    { word: "GÜN BATIMI", info: "Kordon'dan izlenen altın saat; İzmir'in kartpostalı." },
    { word: "ŞİİR", info: "İzmir'i en çok seven edebi tür; Ege'nin dili." },
    { word: "MEKAN", info: "Edebiyatta yer; İzmir'in sokakları birer edebi sahne." },
    { word: "MARTI", info: "Körfez semalarının özgür yolcusu; İzmir'in kuşu." },
    { word: "MAVİ YOLCULUK", info: "Cevat Şakir'in Ege'yi keşfettiği efsanevi deniz serüveni." },
    { word: "İŞGAL", info: "1919'un acısı; İzmir'in direniş destanının başlangıcı." },
    { word: "KÖRFEZ", info: "İzmir'i kucaklayan mavi; şehrin aynası." },
    { word: "İSKELE", info: "Denizle karanın buluştuğu nokta; İzmir'in uğrak yeri." },
];

let wordPool = [];
let currentLevel = 0;
let totalScore = 0;
let playerName = "";
let targetData, targetWord, currentRow, currentTile, isGameOver, isGameFinished;
const mobileInput = document.getElementById('mobile-focus-input');

function focusInput() {
    const isModalOpen = document.getElementById('modal').classList.contains('active');
    const isGameActive = document.getElementById('game-container').style.display === 'flex';
    if (isGameActive && !isGameOver && !isModalOpen && mobileInput) { mobileInput.focus(); }
}

document.addEventListener('click', (e) => { if (e.target.id !== 'player-name') focusInput(); });

function shufflePool(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showSplash() {
    document.getElementById('splash-screen').style.display = 'flex';
}

function startGame() {
    playerName = document.getElementById('player-name').value.trim();
    if (playerName.length < 2) { alert("Lütfen isminizi girin!"); return; }
    const splash = document.getElementById('splash-screen');
    const game = document.getElementById('game-container');
    wordPool = shufflePool([...rawWordPool]);
    splash.style.opacity = '0';
    splash.style.visibility = 'hidden';
    setTimeout(() => {
        splash.style.display = 'none';
        game.style.display = 'flex';
        document.body.classList.add('game-active');
        isGameFinished = false;
        resetGame();
    }, 600);
}

function init() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    const wordLength = targetWord.length;
    board.style.gridTemplateColumns = `repeat(${wordLength}, 1fr)`;
    document.getElementById('level-display').textContent = `Soru ${currentLevel + 1}`;
    document.getElementById('score-display').textContent = `Puan: ${totalScore}`;

    for (let i = 0; i < 6 * wordLength; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.id = `tile-${i}`;
        const charIndex = i % wordLength;
        if (targetWord[charIndex] === ' ') {
            tile.classList.add('space-tile');
            tile.style.background = 'transparent';
            tile.style.border = 'none';
        }
        board.appendChild(tile);
    }

    const tileSize = Math.min(60, Math.floor(380 / wordLength));
    document.querySelectorAll('.tile').forEach(t => {
        t.style.fontSize = `${Math.max(10, tileSize * 0.4)}px`;
    });

    skipSpaces();
    setTimeout(focusInput, 100);
}

function skipSpaces() {
    while (currentTile < targetWord.length && targetWord[currentTile] === ' ') {
        currentTile++;
    }
}

mobileInput.addEventListener('input', (e) => {
    const val = e.target.value;
    const char = val.charAt(val.length - 1);
    const mapped = turkishMap[char] || char.toUpperCase();
    if (/^[A-ZĞÜŞİÖÇI]$/.test(mapped)) handleInput(mapped);
    mobileInput.value = "";
});

mobileInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleInput('ENTER');
    else if (e.key === 'Backspace') handleInput('BACKSPACE');
});

document.addEventListener('keydown', (e) => {
    if (document.activeElement === mobileInput) return;
    if (e.key === 'Enter') { handleInput('ENTER'); return; }
    if (e.key === 'Backspace') { handleInput('BACKSPACE'); return; }
    if (e.key === ' ') return;
    const mapped = turkishMap[e.key] || e.key.toUpperCase();
    if (/^[A-ZĞÜŞİÖÇI]$/.test(mapped)) handleInput(mapped);
});

function handleInput(key) {
    if (isGameOver) return;
    const wordLength = targetWord.length;

    if (key === 'ENTER') {
        const filledCount = Array.from(targetWord).filter(c => c !== ' ').length;
        let writtenCount = 0;
        for (let i = 0; i < wordLength; i++) {
            if (targetWord[i] !== ' ') {
                const tile = document.getElementById(`tile-${currentRow * wordLength + i}`);
                if (tile.textContent !== '') writtenCount++;
            }
        }
        if (writtenCount === filledCount) checkRow();

    } else if (key === 'BACKSPACE') {
        if (currentTile > 0) {
            currentTile--;
            while (currentTile > 0 && targetWord[currentTile] === ' ') {
                currentTile--;
            }
            if (targetWord[currentTile] !== ' ') {
                const tile = document.getElementById(`tile-${currentRow * wordLength + currentTile}`);
                tile.textContent = '';
                tile.removeAttribute('data-state');
            }
        }

    } else if (currentTile < wordLength) {
        const tile = document.getElementById(`tile-${currentRow * wordLength + currentTile}`);
        tile.textContent = key;
        tile.setAttribute('data-state', 'active');
        currentTile++;
        skipSpaces();
    }
}

function checkRow() {
    const wordLength = targetWord.length;
    const rowTiles = [];
    let guess = "";

    for (let i = 0; i < wordLength; i++) {
        const tile = document.getElementById(`tile-${currentRow * wordLength + i}`);
        rowTiles.push(tile);
        if (targetWord[i] === ' ') {
            guess += ' ';
        } else {
            guess += tile.textContent;
        }
    }

    const targetArr = targetWord.split('');
    const states = Array(wordLength).fill('absent');

    guess.split('').forEach((letter, i) => {
        if (targetWord[i] === ' ') { states[i] = 'space'; return; }
        if (letter === targetArr[i]) { states[i] = 'correct'; targetArr[i] = null; }
    });
    guess.split('').forEach((letter, i) => {
        if (states[i] === 'absent' && targetArr.includes(letter)) {
            states[i] = 'present';
            targetArr[targetArr.indexOf(letter)] = null;
        }
    });

    rowTiles.forEach((tile, i) => {
        if (states[i] === 'space') return;
        setTimeout(() => {
            tile.classList.add('flip');
            setTimeout(() => {
                tile.classList.remove('flip');
                tile.classList.add(states[i]);
            }, 250);
        }, i * 150);
    });

    if (guess === targetWord) {
        isGameOver = true;
        totalScore += (6 - currentRow) * 10;
        setTimeout(() => {
            currentLevel++;
            if (currentLevel < wordPool.length) {
                showModal("HARİKA!", targetData.info, "Sonraki Kelime");
            } else {
                isGameFinished = true;
                finishGame();
            }
        }, 1500);
    } else if (currentRow === 5) {
        isGameOver = true;
        isGameFinished = true;
        setTimeout(() => finishGame(`Doğru cevap: ${targetWord}`), 1500);
    } else {
        currentRow++;
        currentTile = 0;
        skipSpaces();
    }
}

function finishGame(customMsg = "") {
    // İsmi Firebase key'i olarak kullan (özel karakterleri temizle)
    const safeKey = playerName
        .replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
        .replace(/ü/g, 'u').replace(/Ü/g, 'U')
        .replace(/ş/g, 's').replace(/Ş/g, 'S')
        .replace(/ı/g, 'i').replace(/İ/g, 'I')
        .replace(/ö/g, 'o').replace(/Ö/g, 'O')
        .replace(/ç/g, 'c').replace(/Ç/g, 'C')
        .replace(/[^a-zA-Z0-9]/g, '_');

    database.ref('leaderboard/' + safeKey).once('value', (snapshot) => {
        const existing = snapshot.val();
        // Sadece yeni skor daha yüksekse kaydet
        if (!existing || totalScore > existing.score) {
            database.ref('leaderboard/' + safeKey).set({
                name: playerName,
                score: totalScore,
                date: Date.now()
            });
        }
        document.getElementById('cert-name').textContent = playerName;
        document.getElementById('cert-score').textContent = totalScore;
        const now = new Date();
        document.getElementById('cert-date').textContent = `${now.getDate()}.${now.getMonth()+1}.${now.getFullYear()}`;
        document.getElementById('certificate-area').style.display = 'block';
        loadLeaderboard(customMsg || "OYUN BİTTİ!");
    });
}

function loadLeaderboard(title) {
    const leaderList = document.getElementById('leader-list');
    leaderList.innerHTML = "Yükleniyor...";
    document.getElementById('leaderboard-area').style.display = 'block';

    database.ref('leaderboard').orderByChild('score').once('value', (snapshot) => {
        leaderList.innerHTML = "";
        let data = [];
        snapshot.forEach(child => data.push(child.val()));

        // Skora göre büyükten küçüğe sırala
        data.sort((a, b) => b.score - a.score);

        data.slice(0, 10).forEach((user, i) => {
            const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`;
            leaderList.innerHTML += `
                <div style="padding: 8px 5px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                    <span>${medal} <b>${user.name}</b></span>
                    <span style="color: #d4af37; font-weight: bold;">${user.score} puan</span>
                </div>`;
        });

        if (data.length === 0) {
            leaderList.innerHTML = "<p style='color:#94a3b8;'>Henüz kayıt yok.</p>";
        }

        showModal(title, `Toplam Puanın: ${totalScore}`, isGameFinished ? "Yeniden Başla" : "Sonraki Kelime");
    });
}

function showModal(title, info, btnText) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-info').textContent = info;
    document.getElementById('modal-btn').textContent = btnText;
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    if (isGameFinished) location.reload(); else resetGame();
}

function resetGame() {
    targetData = wordPool[currentLevel];
    targetWord = targetData.word.toUpperCase();
    currentRow = 0; currentTile = 0; isGameOver = false;
    init();
}

function downloadCertificate() {
    const area = document.getElementById('certificate-to-print');
    html2canvas(area, {
        scale: 4,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
    }).then(canvas => {
        try {
            const imgData = canvas.toDataURL("image/png");
            const link = document.createElement('a');
            link.download = `Edebi_Izmir_Sertifika_${playerName}.png`;
            link.href = imgData;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (e) {
            console.error("İndirme hatası:", e);
            alert("Sertifika indirilirken bir hata oluştu.");
        }
    });
}