import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppBoard } from './board.component';

describe('AppBoard', () => {
  let fixture: ComponentFixture<AppBoard>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppBoard],
    }).compileComponents();
    fixture = TestBed.createComponent(AppBoard);
    fixture.autoDetectChanges();
    element = fixture.nativeElement;
  });

  const cells = () => Array.from(element.querySelectorAll('td'));
  const marks = () => cells().map((cell) => cell.textContent?.trim());
  const modal = () => element.querySelector('.modal-content');

  async function play(...moves: number[]): Promise<void> {
    for (const move of moves) {
      cells()[move].click();
      await fixture.whenStable();
    }
  }

  it('should alternate between O and X', async () => {
    await play(0, 1);

    expect(marks()).toEqual(['O', 'X', '', '', '', '', '', '', '']);
    expect(cells()[0].classList).toContain('player-o');
    expect(cells()[1].classList).toContain('player-x');
  });

  it('should ignore a click on a taken cell', async () => {
    await play(0, 0, 1);

    expect(marks().slice(0, 2)).toEqual(['O', 'X']);
  });

  it('should play a full round, announce the winner and start over', async () => {
    await play(0, 3, 1, 4);
    expect(modal()).toBeNull();

    await play(2);
    expect(modal()?.textContent).toContain('Player O wins!');

    await play(8);
    expect(marks()[8]).toBe('');

    modal()?.querySelector('button')?.click();
    await fixture.whenStable();
    expect(modal()).toBeNull();
    expect(marks()).toEqual(Array(9).fill(''));
  });

  it('should announce a draw', async () => {
    await play(0, 1, 2, 4, 3, 5, 7, 6, 8);

    expect(modal()?.textContent).toContain("It's a draw!");
  });
});
