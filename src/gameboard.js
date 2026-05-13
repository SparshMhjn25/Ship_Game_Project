export default function GameBoard(){
    let board = {};
    let ships = [];
    let missedAttacks = [];
    let hitattacks = [];
    function placeShip(ship, x, y){
        for(let i = 0; i< ship.length; i++){
            board[x + "," + (y + i)] = ship; 
        }
        ships.push(ship);
    }

    function getBoard(){
        return {...board};
    }

    function getHits(){
        return [...hitattacks];
    }

    function getMissed(){
        return [...missedAttacks];
    }
    
    function receiveAttack(x, y){
        if(board.hasOwnProperty(`${x},${y}`)){
            board[`${x},${y}`].hit();
            hitattacks.push(`${x},${y}`);
            return "hit";
        }else{
            missedAttacks.push(`${x},${y}`);
            return "miss";
        }
    }

    function allShipsSunk(){
        for(let item of ships){
            if(!item.isSunk()){
                return false;
            }
        }
        return true;
    }

    return{
        placeShip, getBoard, receiveAttack, getMissed, allShipsSunk, getHits
    }
}