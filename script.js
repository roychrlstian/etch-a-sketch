const resize = document.querySelector("#resize");
const reset = document.querySelector("#reset");
const input = document.querySelector("#size");
const container = document.querySelector("#grid");

function createGrid(gridSize) {
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;
    
    for (let i = 0; i < gridSize * gridSize; i++) {
        const cell = document.createElement('div');
        cell.style.border = '1px solid #ccc';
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
        event.target.style.backgroundColor = `rgba(0, 0, 0, ${alpha})`;
    }
})

