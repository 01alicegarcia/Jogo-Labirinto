
const readline = require('readline-sync');

const MazeCreator = {
    
    mazes: [
        
        [
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#'],
            ['#', 'P', ' ', ' ', ' ', ' ', '#', '#', '#', '#'],
            ['#', '#', '#', '#', '#', ' ', '#', '#', '#', '#'],
            ['#', '#', '#', ' ', ' ', ' ', '#', '#', '#', '#'],
            ['#', '#', '#', ' ', '#', '#', '#', ' ', 'S', '#'],
            ['#', '#', ' ', ' ', '#', '#', '#', ' ', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '#'],
            ['#', ' ', '#', '#', '#', '#', '#', '#', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '#'],
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#']
        ],
        
        [
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#'],
            ['#', 'P', '#', ' ', '#', ' ', ' ', ' ', ' ', '#'],
            ['#', ' ', '#', ' ', '#', '#', '#', '#', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', '#', ' ', ' ', '#'],
            ['#', '#', ' ', '#', ' ', '#', '#', ' ', 'S', '#'],
            ['#', '#', ' ', '#', ' ', '#', '#', ' ', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '#'],
            ['#', ' ', '#', '#', ' ', '#', '#', '#', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '#'],
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#']
        ],
    
        [
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#'],
            ['#', 'P', ' ', ' ', '#', ' ', '#', '#', ' ', '#'],
            ['#', '#', '#', ' ', ' ', ' ', '#', ' ', ' ', '#'],
            ['#', ' ', ' ', '#', ' ', '#', ' ', ' ', '#', '#'],
            ['#', ' ', '#', '#', ' ', '#', ' ', ' ', ' ', '#'],
            ['#', ' ', ' ', ' ', ' ', ' ', '#', ' ', ' ', '#'],
            ['#', '#', '#', ' ', '#', ' ', '#', ' ', ' ', '#'],
            ['#', '#', ' ', ' ', ' ', ' ', ' ', '#', 'S', '#'],
            ['#', '#', ' ', '#', ' ', '#', ' ', ' ', ' ', '#'],
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#']
        ]
    ],
    
    getMaze: function(level) {
        if (level >= this.mazes.length) {
            return null; 
        }
        
        return JSON.parse(JSON.stringify(this.mazes[level]));
    },
    
    getStartPos: function(maze) {
        for (let row = 0; row < maze.length; row++) {
            for (let col = 0; col < maze[row].length; col++) {
                if (maze[row][col] === 'P') {
                    return { row, col };
                }
            }
        }
        return { row: 1, col: 1 }; 
    }
};


let completedMazes = 0; 
let currentMaze = null;
let playerRow = 0;
let playerCol = 0;
const totalMazes = MazeCreator.mazes.length;

function startGame() {
    currentMaze = MazeCreator.getMaze(completedMazes);
    const startPos = MazeCreator.getStartPos(currentMaze);
    playerRow = startPos.row;
    playerCol = startPos.col;
    gameLoop();
}


function printMaze(maze) {
    console.clear();
    console.log(`Labirinto ${completedMazes + 1} de ${totalMazes}`);
    maze.forEach(row => {
        console.log(row.join(''));
    });
}


function gameLoop() {
    printMaze(currentMaze);
    
    const input = readline.question("Use w, s, a, d para se mover. Digite 'q' para sair.\n").toLowerCase();

    if (input === 'q') {
        console.log("Jogo encerrado.");
        return;
    }
    
    let newPlayerRow = playerRow;
    let newPlayerCol = playerCol;

    switch (input) {
        case 'w': newPlayerRow--; break;
        case 's': newPlayerRow++; break;
        case 'a': newPlayerCol--; break;
        case 'd': newPlayerCol++; break;
    }

    const newPositionContent = currentMaze[newPlayerRow]?.[newPlayerCol];

    if (newPositionContent === '#' || newPositionContent === undefined) {
        console.log("Você bateu em uma parede!");
    } else {
        currentMaze[playerRow][playerCol] = ' ';
        playerRow = newPlayerRow;
        playerCol = newPlayerCol;
        currentMaze[playerRow][playerCol] = 'P';
    }

    if (newPositionContent === 'S') {
        completedMazes++;
        if (completedMazes === totalMazes) {
            console.log("\nPARABÉNS! VOCÊ VENCEU O JOGO!");
            return;
        } else {
            console.log(`\nVocê encontrou a saída! Preparando o próximo labirinto (${completedMazes + 1} de ${totalMazes}).`);
            startGame();
            return;
        }
    }
    
    gameLoop();
}


startGame();