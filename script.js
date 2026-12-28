// ==========================================================================
// WEDDING INVITATION SCRIPTS — RANDIMA & DILUKSHI
// Envelope Reveal, Scratch-to-Reveal Date, Countdown, Bilingual i18n, RSVP & Music
// ==========================================================================

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzgL98ER4cma6PNG2w9G1IRzPMWf5P0yoSP76qFdRRizgta0zqwNBHzLjotDlHLEzBE/exec";

async function submitRSVP(name, attendance, guests, wishes) {
    if (SCRIPT_URL === "PASTE_YOUR_WEB_APP_URL_HERE") {
        console.warn("Set SCRIPT_URL to your Google Apps Script web app URL to save RSVPs.");
        return;
    }

    await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({ name, attendance, guests, wishes })
    });
}

const translations = {
    en: {
        tap_to_open: "Tap seal to open",
        envelope_invite: "Together with their families",
        envelope_date: "28 January 2027 · 09:30 AM",
        envelope_venue: "Hotel Green Court · Homagama",
        welcome_to: "Welcome to the",
        ceremony_title: "Wedding Ceremony",
        of_word: "of",
        couple_names: "Randima &amp; Dilukshi",
        hero_date_pill: "28 · January · 2027",
        scroll_down: "Scroll down",

        // Scratch Date
        the_date_title: "The Date",
        scratch_subtitle: "✦ Scratch to reveal the date ✦",
        date_day: "28",
        date_month_name: "January",
        date_year_full: "2027",
        label_day: "DAY",
        label_month: "MONTH",
        label_year: "YEAR",

        // Formal Invitation
        invited_to_ceremony: "YOU ARE INVITED TO THE<br>WEDDING CEREMONY OF",
        groom_name: "Randima",
        with_word: "WITH",
        bride_name: "Dilukshi",
        dear_friends: "Dear Friends",
        invitation_text: "Together with our families, invite you to join us for an unforgettable celebration of love, laughter, and cherished memories as we begin our forever.",

        // Timeline
        timeline_title: "Wedding Timeline",
        poruwa_title: "Poruwa Ceremony",
        poruwa_time: "09:30 AM",
        reception_title: "Lunch &amp; Reception",
        reception_time: "12:00 PM Onwards",
        going_away_title: "Going Away",
        going_away_time: "3:30 PM",

        // Countdown
        countdown_heading: "The Celebration Begins",
        cd_days: "Days",
        cd_hours: "Hours",
        cd_minutes: "Minutes",
        cd_seconds: "Seconds",

        // Location
        venue_label: "Location",
        location_city: "HOMAGAMA, SRI LANKA",
        venue_name: "Emperors Court, Hotel Green Court",
        venue_address: "Hotel Green Court, Homagama, Sri Lanka",
        open_in_maps: "Open in Maps ↗",

        // Dress Code
        dress_code_title: "Dress Code",
        dress_code_desc: "We kindly invite our guests to dress in<br><strong>Formal / Traditional Attire</strong><br>in soft pastel &amp; champagne shades.",
        recommended_shades: "Recommended shades",

        // Page 8: RSVP
        rsvp_title: "Will You Join Us?",
        rsvp_deadline: "Kindly confirm your presence by January 10, 2027",
        label_name: "Your Name",
        placeholder_name: "e.g. Nimna Perera",
        label_attendance: "Attendance",
        attending_yes: "Joyfully Attending",
        attending_no: "Regretfully Declining",
        label_guests: "Number of Guests",
        guest_1: "1 Guest",
        guest_2: "2 Guests",
        guest_3: "3 Guests",
        guest_4: "4 Guests",
        guest_5: "5 Guests",
        label_wishes: "Wishes / Note",
        placeholder_wishes: "Leave a heartfelt message for the couple...",
        btn_confirm_attendance: "Confirm My Attendance",
        btn_submit: "Confirm via WhatsApp",
        success_title: "Thank You!",
        success_desc: "Your response has been recorded.",
        success_desc_whatsapp: "Your response has been recorded. WhatsApp is opening so you can send your confirmation directly to Randima &amp; Dilukshi.",
        save_error: "We couldn't save your response. Please try again.",
        confirm_submit: "Submit your RSVP? Once submitted, it cannot be changed.",
        footer_love: "With Love,"
    },
    si: {
        tap_to_open: "විවෘත කිරීමට මුද්‍රාව ඔබන්න",
        envelope_invite: "දෙමාපියන් සමඟ",
        envelope_date: "2027 ජනවාරි 28 · පෙරවරු 09:30",
        envelope_venue: "හෝටල් ග්‍රීන් කෝට් · හෝමාගම",
        welcome_to: "ආදරණීය ඇරයුමයි !",
        ceremony_title: " ",
        of_word: " ",
        couple_names: "රන්දිම සහ දිලුක්ෂි",
        hero_date_pill: "2027 · ජනවාරි · 28",
        scroll_down: "පහළට යන්න",

        // Scratch Date
        the_date_title: "මංගල දිනය",
        scratch_subtitle: "✦ දිනය බැලීමට කාඩ්පත් මත සූරන්න ✦",
        date_day: "28",
        date_month_name: "ජනවාරි",
        date_year_full: "2027",
        label_day: "දිනය",
        label_month: "මාසය",
        label_year: "වර්ෂය",

        // Formal Invitation
        invited_to_ceremony: "විවාහ මංගල උත්සවය සඳහා<br>ඔබට ගෞරවයෙන් ආරාධනා කරමු",
        groom_name: "රන්දිම",
        with_word: "සහ",
        bride_name: "දිලුක්ෂි",
        dear_friends: "ආදරණීය හිතවතුනි",
        invitation_text: "දෙපාර්ශවයේ දෙමාපියන්ගේ ආශිර්වාදය ඇතිව, අපගේ විවාහ මංගල්‍ය ප්‍රීතිය ඔබ සමග බෙදාගැනීමට ගෞරවයෙන් ආරාධනා කරමු.",

        // Timeline
        timeline_title: "මංගල කාලසටහන",
        poruwa_title: "පෝරුව චාරිත්‍ර",
        poruwa_time: "පෙරවරු 09:30 ",
        reception_title: "දිවා භෝජන සංග්‍රහය",
        reception_time: "පස්වරු 12:00 ",
        going_away_title: "පිටත්ව යාම",
        going_away_time: "පස්වරු 3:30 ",

        // Countdown
        countdown_heading: "මංගල උත්සවයට තවත්",
        cd_days: "දින",
        cd_hours: "පැය",
        cd_minutes: "මිනිත්තු",
        cd_seconds: "තත්පර",

        // Location
        venue_label: "ස්ථානය",
        location_city: "හෝමාගම, ශ්‍රී ලංකාව",
        venue_name: "එම්පෙරර්ස් කෝට්, හෝටල් ග්‍රීන් කෝට්",
        venue_address: "හෝටල් ග්‍රීන් කෝට්, හෝමාගම, ශ්‍රී ලංකාව",
        open_in_maps: "සිතියමේ බලන්න ↗",

        // Dress Code
        dress_code_title: "ඇඳුම් පැළඳුම්",
        dress_code_desc: "මෘදු පැස්ටල් සහ ෂැම්පේන් වර්ණවලින් යුත්<br><strong>උත්සව / සම්ප්‍රදායික ඇඳුමින්</strong><br>සැරසී පැමිණෙන මෙන් කාරුණිකව ඉල්ලා සිටිමු.",
        recommended_shades: "නිර්දේශිත වර්ණ",

        // Page 8: RSVP
        rsvp_title: "සහභාගීත්වය තහවුරු කරන්න",
        rsvp_deadline: "2027 ජනවාරි 10 දිනට පෙර දන්වන්න",
        label_name: "ඔබගේ නම",
        placeholder_name: "උදා: නිම්න පෙරේරා",
        label_attendance: "පැමිණීම",
        attending_yes: "සතුටින් පැමිණෙමි",
        attending_no: "පැමිණීමට නොහැකි බව දන්වමි",
        label_guests: "සහභාගී වන සංඛ්‍යාව",
        guest_1: "අමුත්තන් 1 යි",
        guest_2: "අමුත්තන් 2 යි",
        guest_3: "අමුත්තන් 3 යි",
        guest_4: "අමුත්තන් 4 යි",
        guest_5: "අමුත්තන් 5 යි",
        label_wishes: "සුබපැතුම් / සටහන්",
        placeholder_wishes: "යුවල වෙනුවෙන් ඔබගේ ආශිර්වාදය සහ සුබපැතුම් සටහන් කරන්න...",
        btn_confirm_attendance: "පැමිණීම තහවුරු කරන්න",
        btn_submit: "WhatsApp ඔස්සේ තහවුරු කරන්න",
        success_title: "ස්තූතියි!",
        success_desc: "ඔබගේ පිළිතුර සාර්ථකව සටහන් කර ඇත.",
        success_desc_whatsapp: "ඔබගේ පිළිතුර සාර්ථකව සටහන් කර ඇත. රන්දිම සහ දිලුක්ෂි වෙත පණිවිඩයක් යැවීමට WhatsApp විවෘත වේ.",
        save_error: "ඔබගේ පිළිතුර සුරැකීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.",
        confirm_submit: "ඔබගේ RSVP එක යොමු කරන්නද? යොමු කළ පසු වෙනස් කළ නොහැක.",
        footer_love: "ආදරයෙන්,"
    }
};

let currentLang = 'en';
let envelopeOpened = false;

// ==========================================================================
// ENVELOPE INTRO REVEAL
// ==========================================================================
function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    const card = document.getElementById('envelope-card');
    const video = document.getElementById('hero-bg-video');

    if (card) card.classList.add('opening');
    const overlay = document.getElementById('envelope-overlay');
    if (overlay) overlay.classList.add('opening');

    // Start ambient music on user gesture
    if (!isPlaying) {
        toggleMusic();
    }

    // Ensure background video plays smoothly
    if (video && video.paused) {
        video.play().catch(() => { });
    }

    setTimeout(() => {
        if (overlay) overlay.classList.add('opened');
        document.body.classList.remove('envelope-locked');
    }, 950);
}

// ==========================================================================
// SCRATCH-TO-REVEAL DATE CARDS (HTML5 CANVAS)
// ==========================================================================
function initScratchCards() {
    const cards = document.querySelectorAll('.scratch-card');
    cards.forEach(card => {
        const canvas = card.querySelector('.scratch-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        const drawFoil = () => {
            const w = canvas.width;
            const h = canvas.height;
            const grad = ctx.createLinearGradient(0, 0, w, h);
            grad.addColorStop(0, '#F5E4BE');
            grad.addColorStop(0.35, '#DFBA73');
            grad.addColorStop(0.7, '#C5A059');
            grad.addColorStop(1, '#EBD29B');
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            // Subtle shimmer sparkle
            ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.font = '18px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✦', w / 2, h / 2);
        };

        drawFoil();

        let scratching = false;
        let revealed = false;

        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: ((clientX - rect.left) / rect.width) * canvas.width,
                y: ((clientY - rect.top) / rect.height) * canvas.height
            };
        };

        const scratchAt = (x, y) => {
            if (revealed) return;
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 16, 0, Math.PI * 2);
            ctx.fill();
            checkReveal();
        };

        const checkReveal = () => {
            if (revealed) return;
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let cleared = 0;
            const total = pixels.length / 4;
            for (let i = 3; i < pixels.length; i += 16) {
                if (pixels[i] < 128) cleared++;
            }
            if (cleared / (total / 4) > 0.38) {
                revealed = true;
                card.classList.add('revealed');
            }
        };

        canvas.addEventListener('pointerdown', (e) => {
            scratching = true;
            const pos = getPos(e);
            scratchAt(pos.x, pos.y);
        });

        window.addEventListener('pointerup', () => {
            scratching = false;
        });

        canvas.addEventListener('pointermove', (e) => {
            if (!scratching) return;
            const pos = getPos(e);
            scratchAt(pos.x, pos.y);
        });
    });
}

// ==========================================================================
// LIVE COUNTDOWN TIMER (January 28, 2027 10:30 AM Sri Lanka Time)
// ==========================================================================
function startCountdown() {
    const targetTime = new Date('2027-01-28T10:30:00+05:30').getTime();

    const update = () => {
        const now = Date.now();
        const diff = Math.max(0, targetTime - now);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const dEl = document.getElementById('cd-days');
        const hEl = document.getElementById('cd-hours');
        const mEl = document.getElementById('cd-minutes');
        const sEl = document.getElementById('cd-seconds');

        if (dEl) dEl.textContent = String(days).padStart(2, '0');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
        if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    };

    update();
    setInterval(update, 1000);
}

// ==========================================================================
// LANGUAGE SWITCHER
// ==========================================================================
function switchLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;

    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${lang}`);
    if (activeBtn) activeBtn.classList.add('active');

    const wasLocked = document.body.classList.contains('envelope-locked');
    document.body.className = `lang-${lang}${wasLocked ? ' envelope-locked' : ''}`;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    const nameInput = document.getElementById('guest-name');
    if (nameInput && translations[lang].placeholder_name) {
        nameInput.placeholder = translations[lang].placeholder_name;
    }

    const wishesInput = document.getElementById('guest-wishes');
    if (wishesInput && translations[lang].placeholder_wishes) {
        wishesInput.placeholder = translations[lang].placeholder_wishes;
    }

    const guestSelect = document.getElementById('guest-count');
    if (guestSelect) {
        for (let i = 1; i <= 5; i++) {
            const opt = guestSelect.querySelector(`option[value="${i}"]`);
            if (opt && translations[lang][`guest_${i}`]) {
                opt.textContent = translations[lang][`guest_${i}`];
            }
        }
    }

    try {
        localStorage.setItem('wedding_lang', lang);
    } catch (e) {
        // localStorage unavailable
    }
}

// ==========================================================================
// ATTENDANCE & RSVP
// ==========================================================================
function toggleAttendance(value) {
    const optAttending = document.getElementById('opt-attending');
    const optDeclining = document.getElementById('opt-declining');
    const guestsGroup = document.getElementById('guests-group');

    if (value === 'attending') {
        optAttending.classList.add('selected');
        optDeclining.classList.remove('selected');
        if (guestsGroup) guestsGroup.style.display = 'flex';
    } else {
        optDeclining.classList.add('selected');
        optAttending.classList.remove('selected');
        if (guestsGroup) guestsGroup.style.display = 'none';
    }
}

function askRSVPConfirmation() {
    const dialog = document.getElementById('rsvp-confirm-dialog');
    const message = document.getElementById('rsvp-confirm-message');
    const yesButton = document.getElementById('rsvp-confirm-yes');
    const noButton = document.getElementById('rsvp-confirm-no');

    message.textContent = currentLang === 'si' ? 'ඔබ තහවුරු කරනවාද?' : 'Are you confirming?';
    yesButton.textContent = currentLang === 'si' ? 'ඔව්' : 'Yes';
    noButton.textContent = currentLang === 'si' ? 'නැත' : 'No';

    return new Promise(resolve => {
        let answered = false;

        const finish = confirmed => {
            if (answered) return;
            answered = true;
            yesButton.removeEventListener('click', onYes);
            noButton.removeEventListener('click', onNo);
            dialog.removeEventListener('cancel', onCancel);
            dialog.close();
            resolve(confirmed);
        };
        const onYes = () => finish(true);
        const onNo = () => finish(false);
        const onCancel = event => {
            event.preventDefault();
            finish(false);
        };

        yesButton.addEventListener('click', onYes);
        noButton.addEventListener('click', onNo);
        dialog.addEventListener('cancel', onCancel);
        dialog.showModal();
        noButton.focus();
    });
}

async function handleRSVP(event) {
    event.preventDefault();

    try {
        if (localStorage.getItem('wedding_rsvp_submitted') === 'true') {
            showRSVPSuccess(false);
            return;
        }
    } catch (e) {
        // Continue if storage is unavailable.
    }

    const name = document.getElementById('guest-name').value.trim();
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const guestCount = document.getElementById('guest-count').value;
    const wishes = document.getElementById('guest-wishes').value.trim();
    const shouldOpenWhatsApp = event.submitter?.value !== 'sheet';

    if (!name) {
        alert(currentLang === 'si' ? 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න' : 'Please enter your name');
        return;
    }

    if (!await askRSVPConfirmation()) {
        return;
    }

    const form = document.getElementById('rsvp-form');
    const submitButtons = form.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => { button.disabled = true; });

    let whatsappWindow = null;
    let whatsappUrl = '';
    if (shouldOpenWhatsApp) {
        let message = '';
        if (currentLang === 'si') {
            message += `✨ *විවාහ මංගල්‍ය සහභාගීත්වය: රන්දිම සහ දිලුක්ෂි* ✨\n\n`;
            message += `👤 *නම:* ${name}\n`;
            message += `💌 *පැමිණීම:* ${attendance === 'attending' ? 'සතුටින් පැමිණෙමි' : 'පැමිණීමට නොහැකි බව දන්වමි'}\n`;
            if (attendance === 'attending') {
                message += `👥 *සහභාගී වන සංඛ්‍යාව:* ${guestCount}\n`;
            }
            if (wishes) {
                message += `💭 *සුබපැතුම්:* ${wishes}\n`;
            }
            message += `\nආදරයෙන් ස්තූතියි! 💕`;
        } else {
            message += `✨ *Wedding RSVP: Randima & Dilukshi* ✨\n\n`;
            message += `👤 *Guest Name:* ${name}\n`;
            message += `💌 *Attendance:* ${attendance === 'attending' ? 'Joyfully Attending' : 'Regretfully Declining'}\n`;
            if (attendance === 'attending') {
                message += `👥 *Number of Guests:* ${guestCount}\n`;
            }
            if (wishes) {
                message += `💭 *Wishes / Note:* ${wishes}\n`;
            }
            message += `\nCan't wait to celebrate with you! 🥂`;
        }

        whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        whatsappWindow = window.open('', '_blank');
    }

    try {
        await submitRSVP(name, attendance, guestCount, wishes);
    } catch (error) {
        console.error("Could not save the RSVP to the sheet:", error);
        if (whatsappWindow) whatsappWindow.close();
        submitButtons.forEach(button => { button.disabled = false; });
        alert(translations[currentLang].save_error);
        return;
    }

    if (shouldOpenWhatsApp) {
        if (whatsappWindow) {
            whatsappWindow.location.href = whatsappUrl;
        } else {
            window.location.href = whatsappUrl;
        }
    }

    try {
        localStorage.setItem('wedding_rsvp_submitted', 'true');
        localStorage.setItem('wedding_rsvp_whatsapp', shouldOpenWhatsApp ? 'true' : 'false');
    } catch (e) {
        // The successful submission can still be shown when storage is unavailable.
    }

    showRSVPSuccess(shouldOpenWhatsApp);
}

function showRSVPSuccess(shouldOpenWhatsApp) {
    const form = document.getElementById('rsvp-form');
    const success = document.getElementById('rsvp-success');
    const successDescription = document.querySelector('#rsvp-success [data-i18n="success_desc"]');
    successDescription.dataset.i18n = shouldOpenWhatsApp ? 'success_desc_whatsapp' : 'success_desc';
    successDescription.innerHTML = translations[currentLang][successDescription.dataset.i18n];
    form.style.display = 'none';
    success.style.display = 'block';
}

// ==========================================================================
// AMBIENT WEDDING MUSIC SYNTHESIZER (Web Audio API)
// ==========================================================================
let audioCtx = null;
let isPlaying = false;
let melodyTimeout = null;

const canonNotes = [
    587.33, 440.00, 493.88, 369.99, 392.00, 293.66, 392.00, 440.00,
    587.33, 659.25, 739.99, 587.33, 493.88, 440.00, 392.00, 440.00
];

function playNote(freq, duration = 0.8) {
    if (!audioCtx || !isPlaying) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.07, audioCtx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.error(e);
    }
}

function startMelodyLoop(index = 0) {
    if (!isPlaying) return;
    playNote(canonNotes[index % canonNotes.length], 0.9);
    melodyTimeout = setTimeout(() => {
        startMelodyLoop(index + 1);
    }, 650);
}

function toggleMusic() {
    const btn = document.getElementById('music-toggle');
    const icon = document.getElementById('music-icon');
    const bgAudio = document.getElementById('bg-music');

    if (isPlaying) {
        isPlaying = false;
        clearTimeout(melodyTimeout);
        if (bgAudio && !bgAudio.paused) {
            bgAudio.pause();
        }
        if (btn) btn.classList.remove('playing');
        if (icon) icon.textContent = '▶';
        return;
    }

    isPlaying = true;
    if (btn) btn.classList.add('playing');
    if (icon) icon.textContent = '❚❚';

    // Try playing the MP3 track first; fall back to Web Audio melody if unavailable
    if (bgAudio) {
        bgAudio.volume = 0.7;
        bgAudio.load();
        const playPromise = bgAudio.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                startFallbackMelody();
            });
            return;
        }
    }

    startFallbackMelody();
}

function startFallbackMelody() {
    if (!isPlaying) return;
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(() => {
            if (isPlaying) startMelodyLoop(0);
        }).catch(() => {});
        return;
    }
    startMelodyLoop(0);
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initScratchCards();
    startCountdown();

    try {
        const savedLang = localStorage.getItem('wedding_lang');
        if (savedLang && (savedLang === 'en' || savedLang === 'si')) {
            switchLanguage(savedLang);
        }
    } catch (e) {
        // storage disabled
    }

    try {
        if (localStorage.getItem('wedding_rsvp_submitted') === 'true') {
            const shouldOpenWhatsApp = localStorage.getItem('wedding_rsvp_whatsapp') === 'true';
            showRSVPSuccess(shouldOpenWhatsApp);
        }
    } catch (e) {
        // storage disabled
    }
});
