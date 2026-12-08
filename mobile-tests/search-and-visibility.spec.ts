import { test, expect } from '@mobilewright/test';
import { LogTextBoxPage } from './pages/LogTextBoxPage';
import { SearchFilterPage } from './pages/SearchFilterPage';
import { VisibilityPage } from './pages/VisibilityPage';

test.describe('ApiDemos Search, Visibility & Text', () => {
  test.beforeEach(() => {
    test.setTimeout(60_000);
  });

  test('SRC-01 & SRC-02: filters cheese list positively and handles no-match query', async ({ screen }) => {
    const searchPage = new SearchFilterPage(screen);
    await searchPage.openFromHome();

    await expect(searchPage.resultItem('Abbaye de Belloc')).toBeVisible();

    // Positive match
    await searchPage.filterBy('American');
    await expect(searchPage.resultItem('American Cheese')).toBeVisible();
    await expect(searchPage.resultItem('Abbaye de Belloc')).toBeHidden();

    // Negative / empty result
    await searchPage.filterBy('ZZZ_NO_MATCH');
    await expect(searchPage.allResultItems).toHaveCount(0);

    // Clear filter restores items
    await searchPage.clearFilter();
    await expect(searchPage.resultItem('Abbaye de Belloc')).toBeVisible();
  });

  test('VIS-01: transitions View B between Visible, Invisible, and Gone', async ({ screen }) => {
    const visibility = new VisibilityPage(screen);
    await visibility.openFromHome();

    await expect(visibility.viewA).toBeVisible();
    await expect(visibility.viewB).toBeVisible();
    await expect(visibility.viewC).toBeVisible();

    await visibility.invisButton.tap();
    await expect(visibility.viewB).toBeHidden();
    await expect(visibility.viewC).toBeVisible();

    await visibility.goneButton.tap();
    await expect(visibility.viewB).toBeHidden();
    await expect(visibility.viewC).toBeVisible();

    await visibility.visButton.tap();
    await expect(visibility.viewB).toBeVisible();
  });

  test('TXT-01: appends log lines on Add and leaves text unchanged on Do nothing', async ({ screen }) => {
    const logPage = new LogTextBoxPage(screen);
    await logPage.openFromHome();

    await expect(logPage.logText).toBeEmpty();

    await logPage.doNothingButton.tap();
    await expect(logPage.logText).toBeEmpty();

    await logPage.addButton.tap();
    await expect(logPage.logText).toContainText('This is a test');

    await logPage.addButton.tap();
    const content = await logPage.logText.getText();
    expect(content.match(/This is a test/g)?.length).toBe(2);
  });
});

