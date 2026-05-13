import Player from "../src/player.js"
import Ship from '../src/ship.js';

describe('Player', ()=>{
    test('Player contains gameboard instance', ()=>{
        const player = Player();
        const gameboard = player.getGameBoard();
        expect(gameboard.getBoard()).toBeTruthy();
    })

    test('Attack delegation', ()=>{
        const player1 = Player();
        const player2 = Player();
        const ship = Ship(3);
        const gameBoard2 = player2.getGameBoard();
        gameBoard2.placeShip(ship, 0, 0);
        player1.attack(gameBoard2, 0, 1);
        expect(ship.hits).toBe(1);
    })
})