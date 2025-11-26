// --- 1. GESTION DES FLOCONS ---
function createSnow() {
    const container = document.getElementById('snow-container');
    const snowflakeCount = 50; // Nombre de flocons

    for (let i = 0; i < snowflakeCount; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.textContent = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = Math.random() * 3 + 2 + 's'; // Vitesse aléatoire
        flake.style.opacity = Math.random();
        flake.style.fontSize = Math.random() * 10 + 10 + 'px';
        container.appendChild(flake);
    }
}
createSnow();

// --- 2. LOGIN SYSTEM (HASH SHA-256) ---
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function checkLogin() {
    const input = document.getElementById('password-input').value;
    const errorMsg = document.getElementById('error-msg');
    
    // Pour générer ton propre hash, décommente la ligne suivante et regarde la console :
    // sha256(input).then(h => console.log("HASH:", h));

    const inputHash = await sha256(input);

    if (inputHash === PASSWORD_HASH) {
        localStorage.setItem('advent_auth', 'true');
        showCalendar();
    } else {
        errorMsg.textContent = "Mot de passe incorrect 🔒";
        errorMsg.style.color = "#ff6b6b";
    }
}

function showCalendar() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('calendar-container').classList.remove('hidden');
    initGrid();
}

// Vérifier si déjà connecté
if (localStorage.getItem('advent_auth') === 'true') {
    showCalendar();
}

// --- 3. LOGIQUE CALENDRIER ---
function initGrid() {
    const grid = document.getElementById('grid');
    grid.innerHTML = '';
    
    // Récupérer la date actuelle
    const now = new Date();
    // const currentMonth = now.getMonth(); // 11 = Décembre
    // const currentDay = now.getDate();
    
    // DEBUG: Pour tester, décommente la ligne suivante pour simuler qu'on est le 25 Décembre
    const currentMonth = 11; const currentDay = 25;

    calendarData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'day-box';
        
        // Image de fond de la case
        const img = document.createElement('img');
        img.src = item.image;
        img.className = 'bg-img';
        card.appendChild(img);

        // Numéro
        const num = document.createElement('span');
        num.textContent = item.day;
        card.appendChild(num);

        // Vérification de l'état (Ouvert / Verrouillé)
        const isOpened = localStorage.getItem(`day_${item.day}`) === 'opened';
        
        // Logique de verrouillage
        // Est-ce qu'on est en décembre ? Est-ce que le jour est passé ?
        const isDecember = currentMonth === 11; // JS compte les mois de 0 à 11
        const isUnlockable = isDecember && currentDay >= item.day;

        if (isOpened) {
            card.classList.add('opened');
            // On peut re-cliquer même si ouvert
            card.onclick = () => openModal(item);
        } else if (isUnlockable) {
            // Pas encore ouvert, mais date ok
            card.onclick = () => {
                card.classList.add('opened');
                localStorage.setItem(`day_${item.day}`, 'opened');
                openModal(item);
            };
        } else {
            // Trop tôt
            card.classList.add('locked');
            card.onclick = () => {
                alert(`Patience ! Cette case ne s'ouvre que le ${item.day} décembre 🎅`);
            };
        }

        grid.appendChild(card);
    });
}

// --- 4. GESTION MODALE ---
function openModal(item) {
    const modal = document.getElementById('modal');
    const body = document.getElementById('modal-body');
    modal.classList.remove('hidden');
    body.innerHTML = ''; // Reset content

    let contentHtml = '';

    // Gestion intelligente des liens Youtube et Spotify
    if (item.type === 'youtube') {
        // Convertit un lien watch?v= en embed/
        let videoId = item.content.split('v=')[1];
        if(!videoId && item.content.includes('youtu.be')) videoId = item.content.split('/').pop();
        const ampersandPosition = videoId ? videoId.indexOf('&') : -1;
        if(ampersandPosition !== -1) {
            videoId = videoId.substring(0, ampersandPosition);
        }
        contentHtml = `<iframe class="youtube-embed" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`;
    
    } else if (item.type === 'spotify') {
        // Transforme lien classique en embed si besoin, ou attend l'iframe
        // Pour faire simple, utilise directement le lien "Intégrer" de spotify ou code suivant:
        // Le code ici suppose un lien "share" simple, on essaye de le convertir
        let trackId = "";
        if(item.content.includes('track')) {
            const parts = item.content.split('/');
            trackId = parts[parts.indexOf('track') + 1].split('?')[0];
            contentHtml = `<iframe style="border-radius:12px" src="https://open.spotify.com/embed/track/${trackId}?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
        } else {
            contentHtml = `<a href="${item.content}" target="_blank" style="color:white">Ouvrir sur Spotify 🎵</a>`;
        }

    } else if (item.type === 'image') {
        contentHtml = `<img src="${item.content}" class="content-img" alt="Surprise">`;
    
    } else {
        // Texte
        contentHtml = `<p style="font-size: 1.2rem; line-height: 1.6;">${item.content}</p>`;
    }

    body.innerHTML = contentHtml;
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    // Arrêter les vidéos/sons quand on ferme
    document.getElementById('modal-body').innerHTML = '';
}

// Fermer en cliquant en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        closeModal();
    }
}