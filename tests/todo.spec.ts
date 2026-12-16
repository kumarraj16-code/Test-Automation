import { expect, test } from '@playwright/test';

test('adds and completes a todo item', async ({ page }) => {
  await page.goto('/todomvc/');

  const newTodo = page.getByPlaceholder('What needs to be done?');
  await newTodo.fill('Buy milk');
  await newTodo.press('Enter');

  const todoItem = page.getByRole('listitem').filter({ hasText: 'Buy milk' });
  await expect(todoItem).toBeVisible();
  await todoItem.locator('input.toggle').check();
  await expect(todoItem).toHaveClass(/completed/);
});
