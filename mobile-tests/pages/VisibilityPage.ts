import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class VisibilityPage extends BasePage {
  readonly viewA: Locator;
  readonly viewB: Locator;
  readonly viewC: Locator;
  readonly visButton: Locator;
  readonly invisButton: Locator;
  readonly goneButton: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.viewA = screen.getByText('View A');
    this.viewB = screen.getByTestId('victim');
    this.viewC = screen.getByText('View C');
    this.visButton = screen.getByTestId('vis');
    this.invisButton = screen.getByTestId('invis');
    this.goneButton = screen.getByTestId('gone');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Visibility', scroll: true },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Views/Visibility');
    await expect(this.visButton).toBeVisible();
  }
}

