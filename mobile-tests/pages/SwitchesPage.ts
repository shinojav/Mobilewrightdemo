import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class SwitchesPage extends BasePage {
  readonly standardSwitch: Locator;
  readonly defaultOnSwitch: Locator;
  readonly monitoredSwitch: Locator;
  readonly customizedTextSwitch: Locator;
  readonly matchParentSwitch: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.standardSwitch = screen.getByText('Standard switch');
    this.defaultOnSwitch = screen.getByText('Default is on');
    this.monitoredSwitch = screen.getByTestId('monitored_switch');
    this.customizedTextSwitch = screen.getByText('Customized text');
    this.matchParentSwitch = screen.getByText('Switch with match_parent width');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Switches', scroll: true },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Views/Switches');
    await expect(this.standardSwitch).toBeVisible();
  }
}

