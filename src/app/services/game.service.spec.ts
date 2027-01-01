import { TestBed } from '@angular/core/testing';

import { GameService } from './game.service';

describe('GameService', () => {
  let service: GameService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameService);
  });

  it('should start with an empty board and player O', () => {
    expect(service.board.flat()).toEqual(Array(9).fill(''));
    expect(service.currentPlayer).toBe('O');
    expect(service.winner).toBeNull();
    expect(service.isDraw).toBe(false);
  });

  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const player of ['O', 'X']) {
    for (const line of winningLines) {
      it(`should find ${player} as winner on cells ${line.join(', ')}`, () => {
        service.currentPlayer = player;
        for (const cell of line) {
          service.board[Math.floor(cell / 3)][cell % 3] = player;
        }

        expect(service.checkWinner()).toBe(true);
        expect(service.winner).toBe(player);
      });
    }
  }

  it('should not find a winner on a line with mixed marks', () => {
    service.board[0] = ['O', 'X', 'O'];

    expect(service.checkWinner()).toBe(false);
    expect(service.winner).toBeNull();
  });

  it('should only report a draw when the board is full', () => {
    service.board = [
      ['O', 'X', 'O'],
      ['O', 'X', 'X'],
      ['X', 'O', ''],
    ];
    expect(service.checkDraw()).toBe(false);

    service.board[2][2] = 'O';
    expect(service.checkWinner()).toBe(false);
    expect(service.checkDraw()).toBe(true);
  });

  it('should restore the starting state on reset', () => {
    service.board[1][1] = 'X';
    service.currentPlayer = 'X';
    service.winner = 'X';
    service.isDraw = true;

    service.resetBoard();

    expect(service.board.flat()).toEqual(Array(9).fill(''));
    expect(service.currentPlayer).toBe('O');
    expect(service.winner).toBeNull();
    expect(service.isDraw).toBe(false);
  });
});
