import { expect, Page, test } from '@playwright/test';

const problems: string[] = [];

test.beforeEach(async ({ page }) => {
  problems.length = 0;
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    // A font that fails to load is a network problem, not an app problem
    if (
      message.type() === 'error' &&
      !/fonts\.(googleapis|gstatic)/.test(message.location().url)
    ) {
      problems.push(message.text());
    }
  });
  await page.goto('/');
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

async function play(page: Page, moves: number[]): Promise<void> {
  for (const [turn, cell] of moves.entries()) {
    await page.locator('td').nth(cell).click();
    await expect(page.locator('td').nth(cell)).toHaveText(
      turn % 2 === 0 ? 'O' : 'X',
    );
  }
}

async function screenshot(page: Page, name: string): Promise<void> {
  const path = `screenshots/${test.info().project.name}-${name}.png`;
  await page.screenshot({ path, fullPage: true });
}

test('O wins and a new game starts', async ({ page }) => {
  await screenshot(page, '1-start');
  await play(page, [0, 3, 1, 4]);
  await screenshot(page, '2-playing');

  await play(page, [2]);
  await expect(page.getByText('Player O wins!')).toBeVisible();
  await screenshot(page, '3-win');

  await page.getByRole('button', { name: 'New Game' }).click();
  await expect(page.getByText('Game Over!')).toBeHidden();
  await expect(page.locator('td')).toHaveText(Array(9).fill(''));
});

test('a full board without a winner is a draw', async ({ page }) => {
  await play(page, [0, 1, 2, 4, 3, 5, 7, 6, 8]);
  await expect(page.getByText("It's a draw!")).toBeVisible();
  await screenshot(page, '4-draw');
});

test('Reset Game clears a game in progress', async ({ page }) => {
  await play(page, [4, 0]);
  await page.getByRole('button', { name: 'Reset Game' }).click();
  await expect(page.locator('td')).toHaveText(Array(9).fill(''));
});

test('the server sends the rendered board and rejects bad requests', async ({
  request,
}) => {
  const home = await request.get('/');
  expect(home.status()).toBe(200);
  expect((await home.text()).match(/<td/g)).toHaveLength(9);

  expect((await request.get('/does-not-exist')).status()).toBe(404);
  expect((await request.get('/%E0%A4%A')).status()).toBe(400);
  const wrongHost = await request.get('/', {
    headers: { Host: 'evil.example' },
  });
  expect(wrongHost.status()).toBe(400);
});
