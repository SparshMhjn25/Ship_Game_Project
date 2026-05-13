

export default function renderBoard(gameboard, container, showShips){
    const boardData = gameboard.getBoard();
    const hits = gameboard.getHits();
    const misses = gameboard.getMissed();
    container.innerHTML = '';
    for(let i =0; i<10; i++){
        for(let j = 0; j<10; j++){
            const cell = document.createElement('div');
            cell.dataset.x = i;
            cell.dataset.y = j;
            container.appendChild(cell);
            cell.classList.add('cell');
            let key =  `${i},${j}`;
            if(hits.includes(key)){
                cell.style.backgroundColor = 'red';
            }else if(misses.includes(key)){
                cell.style.backgroundColor = 'grey';
            }else if(boardData.hasOwnProperty(key)){
                if(showShips){
                    cell.style.backgroundColor = 'green';
                }
            }

        }
    }
}
