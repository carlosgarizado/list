import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function selectTaskCategory(page: Page, categoryName: string): Promise<void> {
  await page.locator('ion-select').click();
  const categoryDialog = page.getByRole('alertdialog');
  await expect(categoryDialog).toBeVisible();
  await categoryDialog.getByRole('radio', { name: categoryName, exact: true }).click();
  await categoryDialog.getByRole('button', { name: 'Seleccionar', exact: true }).click();
  await expect(categoryDialog).toBeHidden();
}

async function createTask(page: Page, title: string, categoryName: string): Promise<void> {
  await page.getByRole('button', { name: 'Nueva tarea', exact: true }).click();
  await page.getByRole('textbox', { name: 'Tarea', exact: true }).fill(title);
  await selectTaskCategory(page, categoryName);
  await page.getByRole('button', { name: 'Guardar tarea', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nueva tarea', exact: true })).toBeHidden();
}

test('creates, completes, persists and deletes a task', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Nueva tarea', exact: true }).click();
  await page.getByRole('textbox', { name: 'Tarea', exact: true }).fill('Preparar la demo');
  await selectTaskCategory(page, 'Trabajo');
  await page.getByRole('button', { name: 'Guardar tarea' }).click();
  await expect(page.getByRole('heading', { name: 'Nueva tarea', exact: true })).toBeHidden();
  await expect(page.getByText('0 de 1 completadas')).toBeVisible();
  const taskCheckbox = page.getByRole('checkbox', { name: 'Preparar la demo', exact: true });
  await taskCheckbox.click();
  await expect(taskCheckbox).toBeChecked();
  await expect(page.getByText('1 de 1 completadas')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('checkbox', { name: 'Preparar la demo', exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Eliminar tarea Preparar la demo', exact: true }).click();
  await page.getByRole('button', { name: 'Sí, eliminar tarea', exact: true }).click();
  await expect(page.getByRole('heading', { name: '¿Eliminar tarea?' })).toBeHidden();
  await expect(page.getByText('Tu próximo paso empieza aquí')).toBeVisible();
});

test('creates, edits and removes a category while retaining its tasks', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Categorías', exact: true }).click();
  await page.getByRole('button', { name: 'Nueva categoría', exact: true }).click();
  await page.getByRole('textbox', { name: 'Nombre', exact: true }).fill('Viajes');
  const blueColor = page.getByRole('radio', { name: 'Azul', exact: true });
  await blueColor.click();
  await expect(blueColor).toBeChecked();
  await page.getByRole('button', { name: 'Crear categoría', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nueva categoría', exact: true })).toBeHidden();
  await page.getByRole('tab', { name: 'Mis tareas', exact: true }).click();
  await page.getByRole('button', { name: 'Nueva tarea', exact: true }).click();
  await page.getByRole('textbox', { name: 'Tarea', exact: true }).fill('Reservar hotel');
  await selectTaskCategory(page, 'Viajes');
  await page.getByRole('button', { name: 'Guardar tarea' }).click();
  await expect(page.getByRole('heading', { name: 'Nueva tarea', exact: true })).toBeHidden();
  await page.getByRole('tab', { name: 'Categorías', exact: true }).click();
  await page.getByRole('button', { name: 'Editar categoría Viajes', exact: true }).click();
  await page.getByRole('textbox', { name: 'Nombre', exact: true }).fill('Vacaciones');
  await page.getByRole('button', { name: 'Guardar cambios', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Editar categoría', exact: true })).toBeHidden();
  await page.getByRole('button', { name: 'Editar categoría Vacaciones', exact: true }).click();
  await page.getByRole('button', { name: 'Eliminar categoría', exact: true }).click();
  await page.getByRole('button', { name: 'Sí, eliminar categoría', exact: true }).click();
  await expect(page.getByRole('heading', { name: '¿Eliminar categoría?' })).toBeHidden();
  await page.getByRole('tab', { name: 'Mis tareas', exact: true }).click();
  await expect(page.locator('app-task-card')).toContainText('Reservar hotel');
  await expect(page.locator('app-task-card')).toContainText('Sin categoría');
});

test('validates empty tasks and duplicate category names', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Nueva tarea', exact: true }).click();
  await page.getByRole('textbox', { name: 'Tarea', exact: true }).fill('   ');
  await page.getByRole('button', { name: 'Guardar tarea' }).click();
  await expect(page.getByText('Escribe el nombre de la tarea.')).toBeVisible();
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nueva tarea', exact: true })).toBeHidden();
  await page.getByRole('tab', { name: 'Categorías', exact: true }).click();
  await page.getByRole('button', { name: 'Nueva categoría', exact: true }).click();
  await page.getByRole('textbox', { name: 'Nombre', exact: true }).fill('Trabajo');
  await page.getByRole('button', { name: 'Crear categoría', exact: true }).click();
  await expect(page.getByText('Ya existe una categoría con ese nombre.').last()).toBeVisible();
});

test('filters user-created tasks and captures the four reference screens', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Probar con tareas de ejemplo' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Crear tarea', exact: true })).toBeVisible();
  await createTask(page, 'Enviar propuesta', 'Trabajo');
  await createTask(page, 'Reservar cita', 'Personal');
  await expect(page.locator('app-task-card')).toHaveCount(2);
  await page.screenshot({ path: 'docs/screenshots/tasks.png', fullPage: true, animations: 'disabled' });
  await page
    .locator('ion-segment-button')
    .filter({ has: page.getByRole('tab', { name: 'Personal', exact: true }) })
    .click();
  await expect(page.locator('app-task-card')).toHaveCount(1);
  await expect(page.locator('app-task-card')).toContainText('Reservar cita');
  await page
    .locator('ion-segment-button')
    .filter({ has: page.getByRole('tab', { name: 'Todas', exact: true }) })
    .click();
  await page.getByRole('button', { name: 'Nueva tarea', exact: true }).click();
  await page.getByRole('textbox', { name: 'Tarea', exact: true }).fill('Planificar la próxima semana');
  await page.screenshot({ path: 'docs/screenshots/new-task.png', fullPage: true, animations: 'disabled' });
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nueva tarea', exact: true })).toBeHidden();
  await page.getByRole('tab', { name: 'Categorías', exact: true }).click();
  await expect(page.locator('app-category-card')).toHaveCount(3);
  await page.screenshot({ path: 'docs/screenshots/categories.png', fullPage: true, animations: 'disabled' });
  await page.getByRole('button', { name: 'Editar categoría Trabajo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Editar categoría', exact: true })).toBeVisible();
  await page.screenshot({ path: 'docs/screenshots/edit-category.png', fullPage: true, animations: 'disabled' });
});

test('bounds rendered rows when loading a large persisted list', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'list.state.v1',
      JSON.stringify({
        version: 1,
        categories: [],
        tasks: Array.from({ length: 1000 }, (_, index) => ({
          id: String(index),
          title: 'Tarea ' + index,
          categoryId: null,
          completed: false,
          createdAt: index,
        })),
      }),
    );
  });
  await page.goto('/');
  await expect(page.locator('app-task-card')).toHaveCount(40);
  await expect(page.getByText('0 de 1000 completadas')).toBeVisible();
  await page.getByRole('button', { name: 'Siguiente', exact: true }).click();
  await expect(page.locator('app-task-card').first()).toContainText('Tarea 40');
  await expect(page.locator('app-task-card')).toHaveCount(40);
});
