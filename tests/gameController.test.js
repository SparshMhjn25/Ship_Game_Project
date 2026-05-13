import gameController from "../src/gameController.js"
import Ship from "../src/ship.js";

describe('GameController', ()=>{
    test('Two player exist',()=>{
        const controller = gameController();
        const player1 = controller.getPlayer1();
        const player2 = controller.getPlayer2();
        const currentplayer = controller.getCurrentPlayer();
        expect(player1).toBeTruthy();
        expect(player2).toBeTruthy();
        expect(currentplayer).toBe(player1);
    })

    test('Playturn return hit', ()=>{
        const controller = gameController();
        const player1 = controller.getPlayer1();
        const player2 = controller.getPlayer2();
        const currentplayer = controller.getCurrentPlayer();
        const ship = Ship(3);
        const p2board = player2.getGameBoard();
        p2board.placeShip(ship, 0, 0);
        const result = controller.playTurn(0,2);
        expect(result).toBe('hit');
        expect(ship.hits).toBe(1);
        expect(controller.getCurrentPlayer()).toBe(player2);
    })
})