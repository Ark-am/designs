import { test, expect } from '@playwright/test'

const button = (scope, name) => scope.getByRole('button', { name, exact: true })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      hardwareConcurrency: { value: 8 },
      deviceMemory: { value: 8 },
    })
  })
  await page.goto('/')
})

test('keyboard and pointer selections carry through the service tour', async ({ page }) => {
  const radio = (name) => page.getByRole('radio', { name })
  await radio('Custom software').press('ArrowLeft')
  await expect(radio('UI/UX design')).toBeFocused()
  await expect(radio('UI/UX design')).toBeChecked()
  await radio('Cloud & DevOps').click()
  await expect(radio('Cloud & DevOps')).toBeChecked()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/cloud/i)

  await button(page, 'Explore the service').click()
  const tour = page.getByRole('navigation', { name: 'Tour sections' })
  await expect(button(tour, 'Service')).toHaveAttribute('aria-current', 'step')
  await expect(page.getByText('AWS', { exact: true })).toBeVisible()
  await button(tour, 'Solutions').click()
  await button(page, 'Monitoring').click()
  await expect(button(page, 'Monitoring')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText(/alerts and automated backups/)).toBeVisible()
  await button(tour, 'Process').click()
  await button(page, 'Audit').click()
  await expect(page.getByText(/monthly spend/)).toBeVisible()
  await button(page, 'Close step').click()
  await expect(button(page, 'Audit')).toHaveAttribute('aria-pressed', 'false')
  await button(tour, 'Consultation').click()
  await expect(button(page, 'Cloud')).toHaveAttribute('aria-pressed', 'true')
})

test('service menu and consultation drawer open, select and dismiss', async ({ page }) => {
  const trigger = button(page, 'Switch service')
  await trigger.click()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await button(page, 'Mobile & web apps').click()
  await button(page, 'Contact Ark-am').click()
  const drawer = page.getByRole('dialog')
  const service = drawer.getByRole('combobox', { name: 'Service' })
  await expect(service.locator('option:checked')).toHaveText('Mobile & web apps')
  await service.selectOption({ label: 'UI/UX design' })
  await expect(service.locator('option:checked')).toHaveText('UI/UX design')
  await expect(drawer.getByRole('link', { name: 'contact@ark-am.com' })).toHaveAttribute(
    'href',
    'mailto:contact@ark-am.com',
  )
  await button(drawer, 'Close contact').click()
  await expect(drawer).toBeHidden()
  await button(page.getByRole('region', { name: 'Explore our services' }), 'Free consultation').click()
  await expect(drawer).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(drawer).toBeHidden()
})

test('portfolio expands and case studies support wraparound navigation', async ({ page }) => {
  await button(page, 'View work').click()
  const grid = page.locator('#portfolio-grid').getByRole('button')
  await expect(grid).toHaveCount(3)
  await page.getByRole('button', { name: /All \d+ projects/i }).click()
  const last = grid.last()
  await expect(last).toContainText('Ark-am Website')
  await last.click()
  const project = page.getByRole('dialog')
  await expect(project).toHaveAccessibleName(/Ark-am Website/i)
  await button(project, 'Next project').click()
  await expect(project).toHaveAccessibleName(/Ark-FoM/i)
  const study = project.getByRole('link', { name: 'Full case study' })
  await expect(study).toHaveAttribute('href', '#/projects/ark-fom')
  await expect(study).not.toHaveAttribute('target', '_blank')
  await page.keyboard.press('ArrowLeft')
  await expect(project).toHaveAccessibleName(/Ark-am Website/i)
  await button(project, 'Close project').click()
  await expect(project).toBeHidden()
  await button(page, 'Show fewer').click()
  await expect(grid).toHaveCount(3)
})

test.describe('animated WebGL', () => {
  test.use({ reducedMotion: 'no-preference' })

  test('renders the cartridge and reaches the turn controls', async ({ page }) => {
    const canvas = page.locator('.device canvas')
    await expect(canvas).toHaveClass(/ready/)
    await page.getByRole('radio', { name: 'Mobile & web apps' }).click()
    await button(page, 'Explore the service').click()
    await expect(page.getByText('React Native', { exact: true })).toBeVisible()
    await button(page, 'Process').click()
    await button(page, 'Rotate right').click()
    await button(page, 'Prototyping').click()
    await expect(page.getByText(/test the flow between screens/)).toBeVisible()
    await expect(canvas).toHaveClass(/ready/)
  })
})

test('hardware toggle and drag select the active service', async ({ page }) => {
  await button(page, 'Next service').click()
  await expect(page.getByRole('radio', { name: 'Mobile & web apps' })).toBeChecked()
  const from = await page.getByRole('radio', { name: 'Mobile & web apps' }).boundingBox()
  const to = await page.getByRole('radio', { name: 'UI/UX design' }).boundingBox()
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 })
  await page.mouse.up()
  await expect(page.getByRole('radio', { name: 'UI/UX design' })).toBeChecked()
})
