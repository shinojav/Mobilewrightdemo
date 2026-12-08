import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class PreferenceDepsPage extends BasePage {
  readonly wifiRow: Locator;
  readonly wifiCheckbox: Locator;
  readonly wifiSettingsTitle: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.wifiRow = screen.getByText('WiFi');
    this.wifiCheckbox = screen.getByTestId('checkbox');
    this.wifiSettingsTitle = screen.getByText('WiFi settings');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Preference' },
      { label: '3. Preference dependencies' },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Preference/3. Preference dependencies');
    await expect(this.wifiRow).toBeVisible();
  }
}

