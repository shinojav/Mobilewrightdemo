import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class RadioGroupPage extends BasePage {
  readonly snackRadio: Locator;
  readonly breakfastRadio: Locator;
  readonly lunchRadio: Locator;
  readonly dinnerRadio: Locator;
  readonly allRadio: Locator;
  readonly choiceText: Locator;
  readonly clearButton: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.snackRadio = screen.getByTestId('snack');
    this.breakfastRadio = screen.getByTestId('breakfast');
    this.lunchRadio = screen.getByTestId('lunch');
    this.dinnerRadio = screen.getByTestId('dinner');
    this.allRadio = screen.getByTestId('all');
    this.choiceText = screen.getByTestId('choice');
    this.clearButton = screen.getByTestId('clear');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Radio Group', scroll: true },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Views/Radio Group');
    await expect(this.clearButton).toBeVisible();
  }
}

