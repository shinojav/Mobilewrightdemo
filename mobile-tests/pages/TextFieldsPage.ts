import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class TextFieldsPage extends BasePage {
  readonly hintInput: Locator;
  readonly echoInput: Locator;
  readonly echoDisplay: Locator;
  readonly secondInput: Locator;
  readonly firstEdit3Input: Locator;
  readonly secondEdit3Input: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.hintInput = screen.getByTestId('edit');
    this.echoInput = screen.getByTestId('edit1');
    this.echoDisplay = screen.getByTestId('edit1Text');
    this.secondInput = screen.getByTestId('edit2');
    // Two EditText controls on this screen share resource-id "edit3".
    this.firstEdit3Input = screen.getByTestId('edit3').first();
    this.secondEdit3Input = screen.getByTestId('edit3').nth(1);
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'TextFields', scroll: true },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Views/TextFields');
    await expect(this.hintInput).toBeVisible();
  }
}

