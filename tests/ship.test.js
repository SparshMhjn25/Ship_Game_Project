import Ship from '../src/ship.js';

describe('Ship', ()=>{
    test('initializes with correct length', ()=>{
        const ship = Ship(3);
        expect(ship.length).toBe(3);
    })

    test('initializes with 0 hits', ()=>{
        const ship = Ship(3);
        expect(ship.hits).toBe(0);
    })

    test('no. of hits', ()=>{
        const ship = Ship(3);
        ship.hit();
        expect(ship.hits).toBe(1);
    })

    test('ship is not sunk initially', ()=>{
        const ship = Ship(3);
        expect(ship.isSunk()).toBeFalsy();
    })

    test('ship is sunk when len = 3', ()=>{
        const ship = Ship(3);
        ship.hit();
        ship.hit();
        ship.hit();
        expect(ship.isSunk()).toBe(true);
    })
})