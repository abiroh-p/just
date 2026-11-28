import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { finalMessage, isStudyCue, note, story, studyCaptions } from '../src/data/story'

const openStory = (page: Page) => page.getByRole('button', { name: 'Open', exact: true }).click()
const liveBeat = (page: Page) => page.locator('[aria-live="polite"]')
const next = (page: Page) => page.getByRole('button', { name: /^(Continue|Next scene)$/ }).click()
const back = (page: Page) => page.getByRole('button', { name: 'Back', exact: true }).click()

test('opens, finishes a partially typed line, then advances on the next tap', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00') })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Next Chyaa Is Pending' })).toBeVisible()
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00'))
  await openStory(page)
  await expect(liveBeat(page)).toHaveText('Heyyy Natasha!')
  await expect(page.locator('.untyped')).toHaveCount(1)
  await next(page)
  await expect(page.locator('.untyped')).toHaveCount(0)
  await expect(liveBeat(page)).toHaveText('Heyyy Natasha!')
  await page.getByRole('button', { name: 'Continue dialogue' }).click()
  await expect(liveBeat(page)).toHaveText('It’s me.')
})

test('renders ten scenes, reveals both notes, lets readers go back, and replays', async ({ page }) => {
  test.setTimeout(90_000)
  expect(story).toHaveLength(10)
  expect(story.slice(5, 8).map((scene) => scene.id)).toEqual(['appreciation', 'apology', 'reflection'])
  const studyBeats = story.at(-1)?.beats.filter((beat) => isStudyCue(beat.cue))
  expect(studyBeats?.map((beat) => beat.text)).toEqual([
    'Anyway, enough of me being emotional.',
    'IoT and ERM are still left.',
    "Can't wait to revise together when you come back for the exams.",
    'We still have a little more college time left.',
    "And obviously, we'll meet even after that.",
  ])
  const consoleErrors: string[] = []
  page.on('pageerror', (error) => consoleErrors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()) })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await openStory(page)
  await expect(page.locator('.scene-progress li')).toHaveCount(10)
  const apologyCard = page.getByRole('img', { name: 'Sorry, Natasha.', exact: true })
  for (const [sceneIndex, scene] of story.entries()) {
    await expect(page.getByRole('heading', { name: scene.title, exact: true })).toBeVisible()
    await expect(page.getByRole('group', { name: `Scene ${sceneIndex + 1} of ${story.length}` })).toBeVisible()
    await expect(page.locator('.scene-art')).toBeVisible()
    if (scene.id === 'reflection') {
      await back(page)
      await expect(apologyCard).toBeVisible()
      await expect(liveBeat(page)).toHaveText('Just wanted to say that.')
      await next(page)
    }
    for (const [beatIndex, beat] of scene.beats.entries()) {
      await expect(liveBeat(page)).toHaveText(beat.text)
      if (scene.id === 'apology') {
        if (beatIndex >= 4) await expect(apologyCard).toBeVisible()
        else await expect(apologyCard).toHaveCount(0)
      }
      if (isStudyCue(beat.cue)) {
        const illustration = page.getByRole('img', {
          name: studyCaptions[beat.cue] ?? 'Abi and Natasha studying IoT and ERM',
          exact: true,
        })
        await expect(illustration).toBeVisible()
        await expect(illustration.getByText('IoT', { exact: true })).toBeVisible()
        await expect(illustration.getByText('ERM', { exact: true })).toBeVisible()
        await expect(page.getByRole('group', { name: 'Scene 10 of 10' })).toBeVisible()
      }
      if (scene.id === 'ending' && beat.text === finalMessage.title) {
        const lastCaption = page.getByRole('img', { name: 'Lots of things pending, actually.', exact: true })
        await expect(lastCaption).toHaveCount(0)
        await back(page)
        await expect(lastCaption).toBeVisible()
        await next(page)
      }
      await next(page)
      if (scene.id === 'ending' && beatIndex === note.afterBeat) {
        await expect(page.getByRole('heading', { name: 'A little note' })).toBeFocused()
        await expect(page.getByText('Always a call or a message away.')).toBeVisible()
        await back(page)
        await expect(liveBeat(page)).toHaveText(beat.text)
        await next(page)
        await next(page)
        await back(page)
        await expect(page.getByRole('heading', { name: 'A little note' })).toBeVisible()
        await next(page)
      }
    }
  }
  await expect(page.getByRole('heading', { name: 'Next chyaa is pending.' })).toBeVisible()
  await expect(page.getByText('See you soon, bestie.', { exact: true })).toBeVisible()
  await back(page)
  await expect(liveBeat(page)).toHaveText('— Your Abi / Roh')
  await next(page)
  await page.getByRole('button', { name: 'Replay' }).click()
  await expect(page.getByRole('button', { name: 'Open', exact: true })).toBeFocused()
  await openStory(page)
  await expect(liveBeat(page)).toHaveText('Heyyy Natasha!')
  expect(consoleErrors).toEqual([])
})

test('handles rapid taps and keyboard navigation across scene boundaries', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00') })
  await page.goto('/')
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00'))
  await openStory(page)
  const continueButton = page.getByRole('button', { name: 'Continue', exact: true })
  await continueButton.evaluate((button: HTMLButtonElement) => {
    for (let index = 0; index < 18; index += 1) button.click()
  })
  await expect(page.getByRole('heading', { name: 'College days' })).toBeVisible()
  await expect(liveBeat(page)).toHaveText(story[1].beats[0].text)
  await page.keyboard.press('ArrowLeft')
  await expect(liveBeat(page)).toHaveText(story[0].beats.at(-1)!.text)
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(liveBeat(page)).toHaveText(story[1].beats[0].text)
})

test('opens a local photo in a modal and restores focus on Escape', async ({ page }) => {
  test.setTimeout(90_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('**/src/data/photos.ts', (route) => route.fulfill({
    contentType: 'application/javascript',
    body: `export const showDraftPhotos = false;
      export const memoryPhotos = [
        { file: 'qa-memory.svg', alt: 'Sample college photo', caption: 'College memory' },
        { file: 'qa-tea.svg', alt: 'Sample tea photo', caption: 'Tea memory' }
      ];`,
  }))
  await page.route('**/photos/qa-*.svg', (route) => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90"><rect width="140" height="90" fill="tan"/></svg>',
  }))
  await page.goto('/')
  await openStory(page)
  const memoriesIndex = story.findIndex((scene) => scene.id === 'memories')
  for (const scene of story.slice(0, memoriesIndex)) {
    for (const beat of scene.beats) {
      await expect(liveBeat(page)).toHaveText(beat.text)
      await next(page)
    }
  }
  const opener = page.getByRole('button', { name: 'Enlarge photo: College memory' })
  await opener.click()
  const dialog = page.getByRole('dialog', { name: 'College memory' })
  await expect(dialog.getByRole('img', { name: 'Sample college photo' })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(liveBeat(page)).toHaveText(story[memoriesIndex].beats[0].text)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(opener).toBeFocused()
  await next(page)
  await expect(page.getByRole('button', { name: 'Enlarge photo: Tea memory' })).toBeVisible()
})

test('sound starts muted and toggles after an explicit interaction', async ({ page }) => {
  await page.goto('/')
  const sound = page.getByRole('button', { name: 'Background music' })
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
  const loaded = page.waitForResponse('**/audio/after-class.wav')
  await sound.click()
  expect((await loaded).ok()).toBe(true)
  await expect(sound).toHaveAttribute('aria-pressed', 'true')
  await sound.click()
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
})

for (const width of [320, 375, 390, 430, 768, 1024, 1440]) {
  test(`fits the cover and reader at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 600 ? 700 : 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await expect(page.getByRole('button', { name: 'Open', exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await openStory(page)
    await expect(page.getByRole('heading', { name: 'Heyyy Natasha!' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    for (const control of ['Back', 'Continue']) {
      const bounds = await page.getByRole('button', { name: control, exact: true }).boundingBox()
      expect(bounds?.height).toBeGreaterThanOrEqual(44)
      expect(bounds?.width).toBeGreaterThanOrEqual(44)
    }
  })
}
