// --- AUDIO FUNCTIONS ---

// 1. Play sound immediately
function playAudio() {
    var audio = document.getElementById("clickSound");
    if(audio) {
        audio.currentTime = 0; // Reset sound to start if clicked rapidly
        audio.play().catch(e => console.log("Audio play failed (user interaction needed)"));
    }
}

// 2. Play sound, wait 300ms, THEN go to the link
// This prevents the page from switching before the sound plays
function playAndGo(url) {
    playAudio();
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// --- MAIN LOGIC ---

window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('page') === 'gifts') {
        document.getElementById('question-section').style.display = 'none';
        document.getElementById('success-section').style.display = 'block';
    }
};

function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';

    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize * 1.2) + 'px';
    yesBtn.style.padding = (currentSize * 0.8) + 'px ' + (currentSize * 1.5) + 'px';
}

function nextPage() {
    document.getElementById('question-section').style.display = 'none';
    document.getElementById('success-section').style.display = 'block';
}

function openModal(id) {
    document.getElementById(id).style.display = "block";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

// --- LOVE JAR LOGIC ---

const reasons = [
    "The way you smile.",
    "Your voice is my favorite sound.",
    "You make even boring days fun.",
    "You give the absolute best hugs.",
    "How you always want the best for me.",
    "Your kindness to others.",
    "The way your eyes light up.",
    "You are my safe space.",
    "Your sense of humor.",
    "You are beautiful inside and out.",
    "How hard you work.",
    "You understand me like no one else.",
    "Just being near you makes me happy.",
    "You make me want to be a better person.",
    "I love your voice.",
    "You are the love of my life.",
    "The way you play games with me.",
    "Your lovely voice.",
    "The cute nicknames you give me.",
    "You are always there for me.",
    "Because you are YOU.",
    "Our late-night conversations.",
    "How cute you look when you're sleepy.",
    "You always know how to cheer me up.",
    "I can be myself around you.",
    "The way you hold my hand.",
    "You have the biggest heart.",
    "Every memory with you is my favorite.",
    "I love planning a future with you.",
    "You're the first person I want to tell everything to.",
    "I love you more than words can say."
];

function newReason() {
    const jar = document.getElementById('jar');
    const display = document.getElementById('note-display');
    const text = document.getElementById('reasonText');
    
    // 1. Shake the Jar
    jar.classList.add('shake');
    
    // 2. Wait for shake to finish, then show note
    setTimeout(() => {
        jar.classList.remove('shake');
        
        // Pick random reason
        const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
        
        // Update Text
        text.innerText = randomReason;
        
        // Add style class to make it look like a paper
        display.className = "paper-note";
        
    }, 500); 
}