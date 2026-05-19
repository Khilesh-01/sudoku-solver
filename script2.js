const SIZE = 16;
const SUBGRID_SIZE = 4;

function parseChar(char) {
    if (char === "") return 0;
    const num = parseInt(char, 16);
    if (char.toUpperCase() === 'G') {
        return 16;
    }
    return isNaN(num) ? 0 : num;
}

function getBoard() {
    const inputs = document.querySelectorAll('.cell');
    const board = [];
    for (let i = 0; i < SIZE; i++) {
        const row = [];
        for (let j = 0; j < SIZE; j++) {
            const index = i * SIZE + j;
            const value = inputs[index].value;
            row.push(parseChar(value));
        }
        board.push(row);
    }
    return board;
}

async function animateSolution(board) {
    const inputs = document.querySelectorAll('.cell');
    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
            const index = i * SIZE + j;
            if (inputs[index].value === "") {
                inputs[index].style.backgroundColor = "#c0f0c0";
                await new Promise(resolve => setTimeout(resolve, 30));

                let displayValue;
                if (board[i][j] === 16) {
                    displayValue = 'G';
                } else {
                    displayValue = board[i][j].toString(16).toUpperCase();
                }

                inputs[index].value = displayValue;
                inputs[index].style.backgroundColor = "";
                inputs[index].classList.add("solved-cell");
            }
        }
    }
}

function isValid(board, row, col, num) {
    for (let x = 0; x < SIZE; x++) {
        if (board[row][x] === num || board[x][col] === num) return false;
    }

    const startRow = Math.floor(row / SUBGRID_SIZE) * SUBGRID_SIZE;
    const startCol = Math.floor(col / SUBGRID_SIZE) * SUBGRID_SIZE;
    for (let i = 0; i < SUBGRID_SIZE; i++) {
        for (let j = 0; j < SUBGRID_SIZE; j++) {
            if (board[startRow + i][startCol + j] === num) return false;
        }
    }
    return true;
}

function solveSudoku(board) {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (board[row][col] === 0) {
                for (let num = 1; num <= SIZE; num++) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (solveSudoku(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

document.getElementById("solve-button").addEventListener("click", async () => {
    const loader = document.getElementById("loader");
    loader.style.display = "block";
    const board = getBoard();
    const solved = solveSudoku(board);

    setTimeout(async () => {
        loader.style.display = "none";
        if (solved) {
            await animateSolution(board);
        } else {
            alert("No solution exists for this Sudoku.");
        }
    }, 100);
});

document.getElementById("clear-button").addEventListener("click", () => {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.value = "";
        cell.classList.remove("solved-cell");
        cell.style.backgroundColor = "";
    });
});

const toggleSwitch = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggleSwitch.checked = true;
}
toggleSwitch.addEventListener("change", function () {
    if (this.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        cell.addEventListener('keydown', (e) => {
            const row = Math.floor(index / SIZE);
            const col = index % SIZE;
            let targetIndex;
            if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault();
            }

            switch (e.key) {
                case 'ArrowRight':
                    if (col < SIZE - 1) targetIndex = index + 1;
                    break;
                case 'ArrowLeft':
                    if (col > 0) targetIndex = index - 1;
                    break;
                case 'ArrowDown':
                    if (row < SIZE - 1) targetIndex = index + SIZE;
                    break;
                case 'ArrowUp':
                    if (row > 0) targetIndex = index - SIZE;
                    break;
            }

            if (targetIndex !== undefined) {
                cells[targetIndex].focus();
            }
        });
    });
});