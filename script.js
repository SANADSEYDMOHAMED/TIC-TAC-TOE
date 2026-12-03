// ---------- 1. Get elements from the page ----------
const cells = document.querySelectorAll(".cell");     // all 9 cells
const statusText = document.getElementById("status"); // message area
const restartButton = document.getElementById("restart");

// ---------- 2. Game variables ----------
// The board is an array of 9 items. "" means the cell is empty.
// Index positions:  0 1 2
//                   3 4 5
//                   6 7 8
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;   // becomes false when someone wins or it's a draw

// Every possible way to win (each is a list of 3 cell positions)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

// ---------- 3. Handle a player's move ----------
function handleMove(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);   // which cell was clicked (0-8)

  // Ignore the click if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move and show it on the screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds class "x" or "o" for colors
  cell.disabled = true;                            // blocks this cell from being clicked again

  // Check what happened after the move
  const winningCombo = checkWinner();

  if (winningCombo) {
    endGame("Player " + currentPlayer + " wins! 🎉");
    highlightWinner(winningCombo);
  } else if (checkDraw()) {
    endGame("It's a draw! 🤝");
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check winning combinations ----------
// Returns the winning combination (like [0, 1, 2]) or null if nobody has won
function checkWinner() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    // A win = the first cell isn't empty AND all three cells match
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

// ---------- 5. Check for a draw ----------
// Draw = no empty cells left (and no winner, which we already checked)
function checkDraw() {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false;   // found an empty cell, so the game goes on
    }
  }
  return true;
}

// ---------- 6. Switch between players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 7. Helper functions ----------
// Highlight the three winning cells
function highlightWinner(combo) {
  for (let i = 0; i < combo.length; i++) {
    cells[combo[i]].classList.add("winner");
  }
}

// Stop the game and show a message
function endGame(message) {
  gameActive = false;
  statusText.textContent = message;
  // Disable every cell so nothing else can be clicked
  for (let i = 0; i < cells.length; i++) {
    cells[i].disabled = true;
  }
}

// ---------- 8. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  // Clear every cell on the screen
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].disabled = false;
    cells[i].classList.remove("x", "o", "winner");
  }
}

// ---------- 9. Event listeners ----------
// Listen for a click on each cell
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}
// Listen for a click on the restart button
restartButton.addEventListener("click", restartGame);
