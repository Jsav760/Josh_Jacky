// --- MOON PHASE & TIME LOGIC ---

// Function to calculate the moon phase based on the current date.
function getMoonPhase() {
    // 0 = New Moon, 4 = Full Moon
    const phases = [
        'NEW MOON', 'WAXING CRESCENT', 'FIRST QUARTER', 'WAXING GIBBOUS', 
        'FULL MOON', 'WANING GIBBOUS', 'LAST QUARTER', 'WANING CRESCENT'
    ];
    
    // Moon phase emojis
    const phaseEmojis = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];

    const date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    if (month < 3) {
        year--;
        month += 12;
    }

    // Simplified Julian date calculation
    let c = 365.25 * year;
    let e = 30.6 * month;
    let jd = c + e + day - 694039.09;
    jd /= 29.5305882;
    
    let b = Math.round((jd - Math.floor(jd)) * 8); // Phase Index (0-7)
    
    if (b >= 8) {
        b = 0;
    }

    return {
        name: phases[b],
        emoji: phaseEmojis[b]
    };
}


// Function to update the Moon Phase card
function updateMoonPhase() {
    const phaseData = getMoonPhase();
    
    const moonTextElement = document.querySelector('.moon-text');
    if (moonTextElement) {
        moonTextElement.textContent = phaseData.name;
    }

    const moonIconElement = document.querySelector('.moon-icon');
    if (moonIconElement) {
        moonIconElement.textContent = phaseData.emoji;
    }
}

// Function to update a current time display in the header
function updateClock() {
    const now = new Date();
    // Time formatted for Oceanside (PST)
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    
    const h2 = document.querySelector('header h2');
    if (h2) {
        h2.textContent = `Oceanside/Vista Celestial Anomaly Watch | ${timeString}`;
    }
}


// --- EXECUTION ---
updateMoonPhase();
updateClock();
setInterval(updateClock, 60000); 
