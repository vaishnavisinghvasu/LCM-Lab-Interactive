// Game logic for LCM Laboratory
const aNum = document.getElementById('aNum');
const bNum = document.getElementById('bNum');
const multiplesA = document.getElementById('multiplesA');
const multiplesB = document.getElementById('multiplesB');
const message = document.getElementById('message');
const explain = document.querySelector('.explanation-content');
const newBtn = document.getElementById('newBtn');
const hintBtn = document.getElementById('hintBtn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const scoreEl = document.getElementById('score');

let score = 0;
let A = null, B = null, lcmVal = null;
let tiles = [];
let currentDifficulty = 'easy';

function randint(min, max) { 
    return Math.floor(Math.random() * (max - min + 1)) + min; 
}

function setDifficultyRange(d) {
    if (d === 'easy') return [2, 10];
    if (d === 'medium') return [5, 15];
    return [10, 30];
}

function computeLCM(x, y) {
    if (!x || !y) return null;
    function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
    return Math.abs(x * y) / gcd(x, y);
}

function renderMultiples(x, container) {
    container.innerHTML = '';
    const count = 12;
    for (let i = 1; i <= count; i++) {
        const val = x * i;
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.textContent = val;
        tile.dataset.value = val;
        container.appendChild(tile);
        tiles.push(tile);
        tile.addEventListener('click', onTileClick);
    }
}

function onTileClick(e) {
    const val = Number(e.currentTarget.dataset.value);
    
    // Clear previous styles
    clearTileStyles();
    
    // Mark selection
    e.currentTarget.classList.add('selected');
    
    if (val === lcmVal) {
        // Correct answer
        e.currentTarget.classList.add('correct');
        message.textContent = `🎉 Excellent! ${lcmVal} is the LCM of ${A} and ${B}`;
        explain.innerHTML = `
            <div class="explanation-success">
                <strong>Perfect!</strong><br>
                Multiples of ${A}: ${firstNMultiples(A, 8).join(', ')}<br>
                Multiples of ${B}: ${firstNMultiples(B, 8).join(', ')}<br>
                The smallest number in both lists is <strong>${lcmVal}</strong>
            </div>
        `;
        score += 10;
        scoreEl.textContent = score;
        scoreEl.style.transform = 'scale(1.2)';
        setTimeout(() => scoreEl.style.transform = 'scale(1)', 300);
        
        // Reveal other common multiples
        revealCommonMultiples();
        
    } else if (isCommonMultiple(val)) {
        // Common multiple but not the least
        e.currentTarget.classList.add('wrong');
        message.textContent = `${val} is a common multiple, but not the smallest one!`;
        explain.innerHTML = `
            Common multiples include: ${commonMultiplesList().slice(0, 6).join(', ')}.<br>
            The <strong>least</strong> common multiple is ${lcmVal}.
        `;
        score = Math.max(0, score - 2);
        scoreEl.textContent = score;
        
    } else {
        // Not a common multiple
        e.currentTarget.classList.add('wrong');
        message.textContent = `${val} is not in both lists. Keep looking!`;
        explain.innerHTML = `
            Check the multiples carefully.<br>
            Remember: A common multiple must appear in <strong>both</strong> lists.
        `;
        score = Math.max(0, score - 1);
        scoreEl.textContent = score;
    }
}

function clearTileStyles() {
    tiles.forEach(t => {
        t.classList.remove('selected', 'correct', 'wrong', 'hint');
    });
}

function firstNMultiples(x, n) {
    const arr = [];
    for (let i = 1; i <= n; i++) arr.push(x * i);
    return arr;
}

function commonMultiplesList() {
    const arr = [];
    for (let i = 1; i <= 50; i++) {
        const va = A * i;
        if (va % B === 0) arr.push(va);
        if (arr.length >= 10) break;
    }
    return arr;
}

function isCommonMultiple(val) {
    return (val % A === 0) && (val % B === 0);
}

function revealCommonMultiples() {
    tiles.forEach(t => {
        const v = Number(t.dataset.value);
        if (isCommonMultiple(v)) {
            t.classList.add('correct');
        }
    });
}

function newRound() {
    tiles = [];
    clearTileStyles();
    explain.innerHTML = 'Start playing to see explanations here!';
    message.textContent = 'Find the least common multiple! Click a number from either list.';
    
    const range = setDifficultyRange(currentDifficulty);
    
    // Pick two different numbers
    A = randint(range[0], range[1]);
    B = randint(range[0], range[1]);
    
    // Ensure numbers are different and not trivial
    while (A === B) {
        B = randint(range[0], range[1]);
    }
    
    // Update display
    aNum.textContent = A;
    bNum.textContent = B;
    lcmVal = computeLCM(A, B);
    
    // Clear and render multiples
    multiplesA.innerHTML = '';
    multiplesB.innerHTML = '';
    renderMultiples(A, multiplesA);
    renderMultiples(B, multiplesB);
    
    // Add animation to numbers
    aNum.style.animation = 'celebrate 0.6s ease';
    bNum.style.animation = 'celebrate 0.6s ease';
    setTimeout(() => {
        aNum.style.animation = '';
        bNum.style.animation = '';
    }, 600);
}

// Difficulty buttons
difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficultyBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDifficulty = btn.dataset.level;
        newRound();
    });
});

// Hint button
hintBtn.addEventListener('click', () => {
    const commons = commonMultiplesList();
    if (commons.length === 0) {
        message.textContent = 'No common multiples in these lists. Try different numbers!';
    } else {
        message.textContent = `💡 Hint: Common multiples include ${commons.slice(0, 3).join(', ')}`;
        explain.innerHTML = `The smallest common multiple (LCM) is <strong>${lcmVal}</strong>.`;
        
        // Highlight hint tiles
        tiles.forEach(t => {
            const v = Number(t.dataset.value);
            if (commons.slice(0, 3).includes(v)) {
                t.classList.add('hint');
            }
        });
        
        // Remove hint after 3 seconds
        setTimeout(() => {
            tiles.forEach(t => t.classList.remove('hint'));
        }, 3000);
    }
});

// New round button
newBtn.addEventListener('click', newRound);

// Initialize game
newRound();

// Add confetti effect for correct answers (visual enhancement)
function createConfetti() {
    const confettiCount = 30;
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.background = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'][Math.floor(Math.random() * 4)];
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add confetti styles dynamically
const style = document.createElement('style');
style.textContent = `
    .confetti {
        position: fixed;
        top: -10px;
        width: 10px;
        height: 10px;
        opacity: 0;
        animation: confettiFall 3s ease-in-out forwards;
        z-index: 1000;
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .explanation-success {
        color: #059669;
        font-weight: 500;
    }
`;
document.head.appendChild(style);

// Modify the correct answer section to include confetti
const originalOnTileClick = onTileClick;
onTileClick = function(e) {
    const val = Number(e.currentTarget.dataset.value);
    originalOnTileClick.call(this, e);
    if (val === lcmVal) {
        createConfetti();
    }
};
