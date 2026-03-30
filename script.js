const boardSize = 15;
let boardData = []; // 二維陣列儲存棋盤狀態 (0: 空, 1: 黑, 2: 白)
let currentPlayer = 1; // 1 代表黑子, 2 代表白子
let gameOver = false;

const boardElement = document.getElementById('board');
const statusTextElement = document.getElementById('status-text');
const currentPlayerSpan = document.getElementById('current-player');

// 初始化遊戲
function initGame() {
    boardData = Array(boardSize).fill(null).map(() => Array(boardSize).fill(0));
    currentPlayer = 1;
    gameOver = false;
    updateStatusText();
    renderBoard();
}

// 渲染棋盤畫面
function renderBoard() {
    boardElement.innerHTML = '';
    for (let r = 0; r < boardSize; r++) {
        for (let c = 0; c < boardSize; c++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = r;
            cell.dataset.col = c;

            // 點擊事件
            cell.addEventListener('click', () => handleCellClick(r, c));

            // 如果有棋子，就加上棋子元素
            if (boardData[r][c] !== 0) {
                const piece = document.createElement('div');
                piece.className = 'piece ' + (boardData[r][c] === 1 ? 'black' : 'white');
                cell.appendChild(piece);
            }

            boardElement.appendChild(cell);
        }
    }
}

// 處理玩家落子
function handleCellClick(r, c) {
    if (gameOver || boardData[r][c] !== 0) return; // 遊戲結束或該格已有棋子則不理會

    // 落子
    boardData[r][c] = currentPlayer;
    renderBoard();

    // 檢查是否獲勝
    if (checkWin(r, c, currentPlayer)) {
        gameOver = true;
        statusTextElement.innerHTML = `<span class="win-text">遊戲結束！${currentPlayer === 1 ? '黑子' : '白子'} 獲勝！🎉</span>`;
        return;
    }

    // 換人
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateStatusText();
}

// 更新上方狀態文字
function updateStatusText() {
    currentPlayerSpan.textContent = currentPlayer === 1 ? '黑子' : '白子';
    currentPlayerSpan.className = currentPlayer === 1 ? 'black-turn' : 'white-turn';
}

// 核心邏輯：檢查是否連成五子
function checkWin(r, c, player) {
    // 四個方向：水平、垂直、左上到右下、右上到左下
    const directions = [
        [0, 1],  // 橫向
        [1, 0],  // 直向
        [1, 1],  // ↘
        [1, -1]  // ↙
    ];

    for (let [dr, dc] of directions) {
        let count = 1; // 包含自己這顆

        // 往前找
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < boardSize && nc >= 0 && nc < boardSize && boardData[nr][nc] === player) {
            count++;
            nr += dr;
            nc += dc;
        }

        // 往後找
        nr = r - dr;
        nc = c - dc;
        while (nr >= 0 && nr < boardSize && nc >= 0 && nc < boardSize && boardData[nr][nc] === player) {
            count++;
            nr -= dr;
            nc -= dc;
        }

        if (count >= 5) {
            return true;
        }
    }
    return false;
}

// 網頁載入後馬上啟動遊戲
window.onload = initGame;