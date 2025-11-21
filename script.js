console.log('Connected');
let jsConfetti = new JSConfetti();
console.log(jsConfetti);
let _root_container = document.querySelector('.footer-container');
let _gameResultText = document.querySelector('.game-result');
let reloadBtn = document.querySelector('.reference-btn');
let optText = document.querySelector('.opt');
let gameTable = document.createElement('table');
_root_container.appendChild(gameTable);

(() => {
    for (let i = 0; i < 3; i++) {
        let _game_row = document.createElement('tr');
        gameTable.appendChild(_game_row);
        for (let j = 0; j < 3; j++) {
            let _game_column = document.createElement('td');
            _game_column.className = 'game-tiles';
            _game_row.appendChild(_game_column);
        }
    }
})();

let selectOpt = 'X';
let _Xopt = document.querySelector('.X-opt');
let _Oopt = document.querySelector('.O-opt');
let _gameTiles = document.querySelectorAll('.game-tiles');
console.log(_gameTiles);
let noOfAttempts = 0;

const _winingPositions = [
    [0, 1, 2],
    [2, 5, 8],
    [6, 7, 8],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [3, 4, 5],
    [2, 4, 6]
];

function selectedOPT(target) {
    selectOpt = target.innerText;
    target.classList.add('selected');

    if (selectOpt === "X") _Oopt.style.display = 'none';
    if (selectOpt === "O") _Xopt.style.display = 'none';

    optText.textContent = selectOpt;
}

_Xopt.addEventListener('click', (e) => { selectedOPT(e.target) });
_Oopt.addEventListener('click', (e) => { selectedOPT(e.target) });

function highlightWinner(correctAns, opt) {
    if (correctAns) {
        for (let i = 0; i < _gameTiles.length; i++) {
            _gameTiles[i].classList.add("game-tiles-selected");
            reloadBtn.style.visibility = 'visible';
            _gameTiles[i].style.backgroundColor = correctAns.includes(i) ? 'lightgreen' : 'lightcoral';
        }
        _gameResultText.textContent = `The winner is ${opt}.`;

        //Celebration animation code.
        jsConfetti.addConfetti({
            // emojis: ['🌈', '⚡️', '💥', '✨', '💫', '🌸'],
        })
            .then(() => jsConfetti.addConfetti())
            .catch(err => console.log("ERROR: ", err));
    }
    else {
        console.log('Correct ans is not found yet');
    }
}

function isDraw(ans, attempts, box) {
    if (!ans, attempts >= 9) {
        reloadBtn.style.visibility = 'visible';
        _gameResultText.textContent = `The game is Draw.`;

        box.forEach(function (element) {
            element.classList.add("game-tiles-selected");
        })
    }
}

function ansValidation(opt) {
    noOfAttempts++;
    let correctAns = _winingPositions.find((ansArr) => {
        return ansArr.every((ans) => {
            return _gameTiles[ans].textContent === opt;
        });
    });
    console.log(opt + ' ' + correctAns);

    highlightWinner(correctAns, opt);
    isDraw(correctAns, noOfAttempts, _gameTiles);
}


_gameTiles.forEach((node) => {
    node.addEventListener('click', (e) => {
        console.log('Click event invoked!');
        if (e.target.textContent == '') {
            e.target.style.backgroundColor = 'lightgrey';
            if (selectOpt == 'X') {
                e.target.textContent = 'X';
                ansValidation('X');
                selectOpt = 'O';
            }
            else if (selectOpt == 'O') {
                e.target.textContent = 'O';
                ansValidation('O');
                selectOpt = 'X';
            }
        }
        else {
            alert(`This box is already filled with opt ${e.target.textContent}.`);
        }
    });
})

reloadBtn.addEventListener('click', (e) => {
    selectOpt = 'X';
    optText.textContent = selectOpt;
    noOfAttempts = 0;
    _gameTiles.forEach((e) => {
        e.classList.remove('game-tiles-selected')
        e.textContent = '';
        e.style.backgroundColor = 'lightblue';
        _gameResultText.textContent = '...';
        _Oopt.style.display = 'block';
        _Xopt.style.display = 'block';
    });
    if (_Oopt.classList == 'O-opt selected') _Oopt.classList.remove('selected');
    e.target.style.visibility = 'hidden';
});