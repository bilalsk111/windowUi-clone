// --- Start Menu Logic ---
let startMenu = document.getElementById('startmenu');
let startBtn = document.getElementById('startbtn');

function toggleStartMenu() {
    startMenu.classList.toggle('active');
}

// Bahar click karne par start menu band ho jaye
document.addEventListener('click', function(e) {
    if (!startBtn.contains(e.target) && !startMenu.contains(e.target)) {
        startMenu.classList.remove('active');
    }
});

// --- Context Menu (Right Click) Logic ---
let contextMenu = document.getElementById('contextmenu');

document.addEventListener('contextmenu', function(e) {
    e.preventDefault(); // Default browser menu roko
    
    // Mouse ki position lo
    let x = e.clientX;
    let y = e.clientY;

    // Context menu show karo
    contextMenu.style.top = y + "px";
    contextMenu.style.left = x + "px";
    contextMenu.style.display = "flex";
});

// Kahin bhi click karne par Context menu hat jaye
document.addEventListener('click', function() {
    contextMenu.style.display = "none";
});

// --- Clock Logic ---
function updateTime() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 ko 12 banao
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    document.getElementById('clock').innerText = hours + ':' + minutes + ' ' + ampm;
}

setInterval(updateTime, 1000); // Har second update karo
updateTime();