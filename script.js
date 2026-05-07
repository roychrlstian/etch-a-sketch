const resize = document.querySelector("#resize");
const reset = document.querySelector("#reset");
const input = document.querySelector("#size");
const container = document.querySelector("#grid");
const colorInput = document.querySelector("#color");

let currentColor = colorInput ? colorInput.value : "#000000";

function hexToRgba(hex, alpha) {
    const sanitizedHex = hex.replace('#', '');
    const value = sanitizedHex.length === 3
        ? sanitizedHex.split('').map(char => char + char).join('')
        : sanitizedHex;

    const red = parseInt(value.slice(0, 2), 16);
    const green = parseInt(value.slice(2, 4), 16);
    const blue = parseInt(value.slice(4, 6), 16);

    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

if (colorInput) {
    colorInput.addEventListener("input", event => {
        currentColor = event.target.value;
    });
}

function createGrid(gridSize) {
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;
    
    for (let i = 0; i < gridSize * gridSize; i++) {
        const cell = document.createElement('div');
        container.appendChild(cell);
    }
}

resize.addEventListener('click', () => {
    createGrid(parseInt(input.value));
});

reset.addEventListener('click', () => {
    createGrid(parseInt(input.value));
})

createGrid(parseInt(input.value));

container.addEventListener('mouseover', event => {
    if (event.target !== container) {
        const level = parseInt(event.target.dataset.level || 0) + 1;
        event.target.dataset.level = level;
        const alpha = Math.min(level * 0.25, 1);
        event.target.style.backgroundColor = hexToRgba(currentColor, alpha);
        
    }
})

