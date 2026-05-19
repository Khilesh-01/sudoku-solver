const SIZE = 9;

function getBoard() {
    const inputs = document.querySelectorAll('.cell');
    const board = [];
    for (let i = 0; i < SIZE; i++) {
        const row = [];
        for (let j = 0; j < SIZE; j++) {
            const index = i * SIZE + j;
            const value = inputs[index].value;
            row.push(value === "" ? 0 : parseInt(value));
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
                inputs[index].value = board[i][j];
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

    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) return false;
        }
    }
    return true;
}

function solveSudoku(board) {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (board[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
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
    });
    cells.forEach(cell => {
        cell.value = "";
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
            const row = Math.floor(index / 9);
            const col = index % 9;
            let targetIndex;

            if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault(); // ✅ Always prevent number increment/decrement
            }

            switch (e.key) {
                case 'ArrowRight':
                    if (col < 8) targetIndex = index + 1;
                    break;
                case 'ArrowLeft':
                    if (col > 0) targetIndex = index - 1;
                    break;
                case 'ArrowDown':
                    if (row < 8) targetIndex = index + 9;
                    break;
                case 'ArrowUp':
                    if (row > 0) targetIndex = index - 9;
                    break;
            }

            if (targetIndex !== undefined) {
                cells[targetIndex].focus();
            }
        });
    });
});
