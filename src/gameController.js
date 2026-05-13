import Player from "./player.js";

export default function gameController(){
    const player1 = Player();
    const player2 = Player();
    let currentplayer = player1;

    function getPlayer1(){
        return player1;
    }
    
    function getPlayer2(){
        return player2;
    }

    function getCurrentPlayer(){
        return currentplayer;
    }    

    function playTurn(x,y){
        let enemy = (currentplayer===player1)? player2 : player1;
        let enemyGameBoard = enemy.getGameBoard();
        let result = currentplayer.attack(enemyGameBoard, x, y);
        if(enemyGameBoard.allShipsSunk()){
            return 'win';
        }
        currentplayer = enemy;
        return result;
    }

    return{getPlayer1, getPlayer2, getCurrentPlayer, playTurn}
}