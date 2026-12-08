import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class LogTextBoxPage extends BasePage {
  readonly addButton: Locator;
  readonly logText: Locator;
  readonly doNothingButton: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.addButton = screen.getByTestId('add');
    this.logText = screen.getByTestId('text');
    this.doNothingButton = screen.getByRole('button', { name: 'Do nothing' });
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Text' },
      { label: 'LogTextBox' },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Text/LogTextBox');
    await expect(this.addButton).toBeVisible();
  }
}

