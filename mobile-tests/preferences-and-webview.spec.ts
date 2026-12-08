import { test, expect } from '@mobilewright/test';
import { HomePage } from './pages/HomePage';
import { PreferenceDepsPage } from './pages/PreferenceDepsPage';
import { WebViewPage } from './pages/WebViewPage';

test.describe('ApiDemos Preferences & WebView', () => {
  test.beforeEach(() => {
    test.setTimeout(60_000);
  });

  test('PRF-01: toggles WiFi settings enablement based on WiFi checkbox dependency', async ({ screen }) => {
    const prefs = new PreferenceDepsPage(screen);
    await prefs.openFromHome();

    // Normalize starting state in case SharedPreferences persisted from a prior run
    await prefs.wifiCheckbox.uncheck();
    await expect(prefs.wifiCheckbox).not.toBeChecked();
    await expect(prefs.wifiSettingsTitle).toBeDisabled();

    await prefs.wifiCheckbox.check();
    await expect(prefs.wifiCheckbox).toBeChecked();
    await expect(prefs.wifiSettingsTitle).toBeEnabled();

    await prefs.wifiCheckbox.uncheck();
    await expect(prefs.wifiCheckbox).not.toBeChecked();
    await expect(prefs.wifiSettingsTitle).toBeDisabled();
  });

  test('PRF-03: toggles checkbox and switches in Preference -> 9. Switch', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Preference' },
      { label: '9. Switch' },
    ]);

    await home.expectScreenTitle('Preference/9. Switch');
    const checkbox = screen.getByTestId('checkbox');
    const firstSwitch = screen.getByTestId('switch_widget').first();

    // Verify checkbox can toggle off and on regardless of persisted preference state
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
    await checkbox.check();
    await expect(checkbox).toBeChecked();

    // Verify switch can toggle off and on
    await firstSwitch.uncheck();
    await expect(firstSwitch).not.toBeChecked();
    await firstSwitch.check();
    await expect(firstSwitch).toBeChecked();
  });

  test('WEB-01: interacts with embedded WebView content and link navigation', async ({ screen }) => {
    const webViewPage = new WebViewPage(screen);
    await webViewPage.openFromHome();

    await expect(webViewPage.headingText).toBeVisible();
    await expect(webViewPage.textbox).toBeVisible();

    await webViewPage.textbox.fill('Mobilewright WebView');
    await expect(webViewPage.textbox).toHaveText('Mobilewright WebView');

    await webViewPage.linkText.tap();
    await expect(webViewPage.otherPageText).toBeVisible();
  });
});
