import GameBoard from "./gameboard.js";

export default function Player(type){
    const gameBoard = GameBoard();
    function getGameBoard(){
        return gameBoard;
    }

    function attack(enemyBoard, x, y){
        return enemyBoard.receiveAttack(x, y);
    }

    return {type, getGameBoard, attack}
}