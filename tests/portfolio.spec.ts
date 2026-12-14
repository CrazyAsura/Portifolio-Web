import { expect, test } from '@playwright/test';

test('conteúdo, projetos e contatos aparecem sem JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Leon Mendonça');
  await expect(page.getByRole('heading', { name: 'PSG Senac Sergipe', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Portfólio Matheus Mendonça', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rede de Talentos Senac', exact: true })).toBeVisible();

  const testimonials = page.locator('#comentarios');
  await expect(testimonials.locator('cite')).toHaveText('Matheus');
  await expect(testimonials.getByRole('img', { name: '5 de 5 estrelas' })).toBeVisible();

  const about = page.locator('#sobre');
  for (const expectedSkill of [
    'Spec-Driven Development (SDD)',
    'LangChain',
    'LangGraph',
    'CrewAI',
    'LlamaIndex',
    'AgentScope',
    'Deploy Local & em Nuvem',
  ]) {
    await expect(about.getByText(expectedSkill, { exact: true }).first()).toBeVisible();
  }

  await expect(page.locator('a[href="mailto:leoncdzt@gmail.com"]')).toBeVisible();
  await context.close();
});

test('navegação, tema persistente e layout responsivo', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const dock = page.getByRole('navigation', { name: 'Atalhos e aparência' });
  await expect(dock).toHaveCSS('position', 'fixed');
  const dockBox = await dock.boundingBox();
  expect(dockBox).not.toBeNull();
  expect(dockBox!.width).toBeLessThan(300);
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Ativar tema claro' }).click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('persist:portfolio-leon-v1'))).toContain('light');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Ativar tema escuro' })).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Ativar tema escuro' }).click();
  await page.getByRole('link', { name: 'Explorar projetos' }).click();
  await expect.poll(() => page.locator('#projetos').evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(80);
  await expect(page.locator('a.project-link')).toHaveCount(3);
  await expect(page.locator('#projetos a.project-link[href="https://redetalentos.se.senac.br"]')).toHaveCount(1);

  const matheusLink = page.locator('#projetos a.project-link[href="https://portifolio-matheus-mt.vercel.app/"]');
  await matheusLink.scrollIntoViewIfNeeded();
  await expect(matheusLink).toBeVisible();

  const matheusImage = page.locator('img[alt="Interface do projeto Portfólio Matheus Mendonça"]');
  await matheusImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      matheusImage.evaluate(
        (img: HTMLImageElement) =>
          decodeURIComponent(img.getAttribute('src') || '').includes('/matheus-portifolio-image.jpeg') &&
          img.complete &&
          img.naturalWidth > 0,
      ),
    )
    .toBe(true);

  const testimonialsCite = page.locator('#comentarios cite');
  await testimonialsCite.scrollIntoViewIfNeeded();
  await expect(testimonialsCite).toHaveText('Matheus');

  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: test.info().outputPath('portfolio.png'), fullPage: true });
  expect(errors).toEqual([]);
});

test('versão em inglês (/en) renderiza projeto, comentário de Matheus e skills sem erros', async ({ page }) => {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const matheusHeading = page.getByRole('heading', { name: 'Matheus Mendonça Portfolio', exact: true });
  await matheusHeading.scrollIntoViewIfNeeded();
  await expect(matheusHeading).toBeVisible();

  const testimonials = page.locator('#comentarios');
  await testimonials.scrollIntoViewIfNeeded();
  await expect(testimonials.locator('cite')).toHaveText('Matheus');
  await expect(testimonials.getByRole('img', { name: '5 out of 5 stars' })).toBeVisible();

  const deployHeading = page.locator('#sobre').getByRole('heading', { name: 'Local & Cloud Deployment', exact: true });
  await deployHeading.scrollIntoViewIfNeeded();
  await expect(deployHeading).toBeVisible();

  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('cursor personalizado responde ao clique e preserva interação', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Cursor personalizado é exclusivo de mouse.');
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/lenis/);
  await page.mouse.move(250, 250);
  await expect(page.locator('html')).toHaveClass(/custom-cursor/);
  await expect(page.locator('.cursor-dot')).toHaveCSS('opacity', '1');
  await page.mouse.click(250, 250);
  await expect(page.locator('.cursor-ring')).toHaveCSS('opacity', '1');
  await expect(page.locator('.cursor-dot')).toHaveCSS('pointer-events', 'none');
  await page.keyboard.press('Tab');
  await expect(page.locator('html')).not.toHaveClass(/custom-cursor/);
});

test('redução de movimento e touch mantêm os controles nativos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.move(250, 250);
  await expect(page.locator('html')).not.toHaveClass(/custom-cursor/);
  await expect(page.locator('html')).not.toHaveClass(/lenis/);
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('link', { name: 'Explorar projetos' }).click();
  await expect(page).toHaveURL(/#projetos$/);
});

test('tela de carregamento some e barra de progresso acompanha a rolagem', async ({ page }) => {
  await page.goto('/');
  const loader = page.getByRole('status', { name: 'Carregando portfólio' });
  await expect(loader).toBeHidden({ timeout: 5000 });

  const bar = page.locator('div[aria-hidden="true"].origin-left').first();
  await expect(bar).toHaveCSS('position', 'fixed');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(async () => bar.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a)).toBeGreaterThan(0.9);

  await page.reload();
  await expect(page.locator('html')).toHaveClass(/loader-skip/);
});
