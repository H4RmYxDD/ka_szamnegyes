const cells = document.querySelectorAll("#board td");
let grid = Array(9).fill(0);

function updateDisplay() {
  cells.forEach((cell, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    cell.textContent = grid[row * 3 + col];
  });
}

function increment(area) {
  if (area === 0) {
    // A
    grid[0]++;
    grid[1]++;
    grid[3]++;
    grid[4]++;
  } else if (area === 1) {
    // B
    grid[1]++;
    grid[2]++;
    grid[4]++;
    grid[5]++;
  } else if (area === 2) {
    // C
    grid[3]++;
    grid[4]++;
    grid[6]++;
    grid[7]++;
  } else if (area === 3) {
    // D
    grid[4]++;
    grid[5]++;
    grid[7]++;
    grid[8]++;
  }
  updateDisplay();
}

function resetBoard() {
  if (confirm("Biztos nullázod a táblát?")) {
    grid = Array(9).fill(0);
    updateDisplay();
  }
}

updateDisplay();
