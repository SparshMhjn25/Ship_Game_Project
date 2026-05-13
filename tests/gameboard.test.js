import Ship from "../src/ship.js";
import gameBoard from "../src/gameboard.js";

describe('Gameboard', ()=>{
    test('adding ship of length 3 to specified cords', ()=>{
        const gameboard = gameBoard();
        const ship = Ship(3);
        gameboard.placeShip(ship, 0, 0);
        const board = gameboard.getBoard();
        expect(board['0,0']).toBe(ship);
        expect(board['0,1']).toBe(ship);
        expect(board['0,2']).toBe(ship);
    })

    test('attack hit the ship', ()=>{
        const gameboard = gameBoard();
        const ship = Ship(3);
        gameboard.placeShip(ship, 0, 0);
        gameboard.receiveAttack(0, 2);
        expect(ship.hits).toBe(1);
    })

    test('attack missed the ship',()=>{
        const gameboard = gameBoard();
        const ship = Ship(3);
        gameboard.placeShip(ship, 0, 0);
        gameboard.receiveAttack(0,4);
        expect(ship.hits).toBe(0);
        expect(gameboard.getMissed()).toContain('0,4');
    })

    test('Not all ships are sunk', ()=>{
        const gameboard = gameBoard();
        const ship = Ship(3);
        gameboard.placeShip(ship, 0, 0);
        gameboard.receiveAttack(0,0);
        gameboard.receiveAttack(0,2);
        expect(gameboard.allShipsSunk()).toBeFalsy();
    })

    test('all ships are sunk', ()=>{
        const gameboard = gameBoard();
        const ship = Ship(3);
        gameboard.placeShip(ship, 0, 0);
        gameboard.receiveAttack(0,0);
        gameboard.receiveAttack(0,1);
        gameboard.receiveAttack(0,2);
        expect(gameboard.allShipsSunk()).toBeTruthy();
    })
})