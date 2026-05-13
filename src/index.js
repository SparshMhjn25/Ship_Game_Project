import gameController from "./gameController.js";
import Ship from "./ship.js";
import renderBoard from "./render.js";
const playerboard = document.getElementById('player-board');
const enemyboard = document.getElementById('enemy-board');
const gamecontroller = gameController();
const player1 = gamecontroller.getPlayer1();
const player2 = gamecontroller.getPlayer2();
const playerBoard = player1.getGameBoard();
const enemyBoard = player2.getGameBoard();
const playership = Ship(3);
const enemyship = Ship(3);
playerBoard.placeShip(playership, 0, 0);
enemyBoard.placeShip(enemyship, 1, 1);
renderBoard(playerBoard, playerboard, true);
renderBoard(enemyBoard, enemyboard, false);

enemyboard.addEventListener('click', (event) => {

    const target = event.target;

    if(target.classList.contains('cell')){

        let x = target.dataset.x;
        let y = target.dataset.y;

        const alreadyAttacked =
            enemyBoard.getHits().includes(`${x},${y}`) ||
            enemyBoard.getMissed().includes(`${x},${y}`);

        if(alreadyAttacked){
            return;
        }

        const result = gamecontroller.playTurn(x, y);

        renderBoard(enemyBoard, enemyboard, false);
        renderBoard(playerBoard, playerboard, true);

        if(result === 'win'){
            alert('You Win!');
            return;
        }

        let aiX;
        let aiY;
        let attacked = true;

        while(attacked){

            aiX = Math.floor(Math.random() * 10);
            aiY = Math.floor(Math.random() * 10);

            let aiKey = `${aiX},${aiY}`;

            attacked = playerBoard.getHits().includes(aiKey) || playerBoard.getMissed().includes(aiKey);
        }

        setTimeout(() => {

            const aiResult = gamecontroller.playTurn(aiX, aiY);

            renderBoard(enemyBoard, enemyboard, false);
            renderBoard(playerBoard, playerboard, true);

            if(aiResult === 'win'){
                alert('Computer Wins!');
            }

        }, 500);
    }
});