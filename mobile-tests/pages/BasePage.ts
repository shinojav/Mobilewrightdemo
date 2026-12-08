import { expect, type Locator, type Screen } from 'mobilewright';

export class BasePage {
  protected readonly screen: Screen;

  constructor(screen: Screen) {
    this.screen = screen;
  }

  get actionBar(): Locator {
    return this.screen.getByTestId('action_bar');
  }

  actionBarTitle(title: string | RegExp): Locator {
    return this.actionBar.getByText(title);
  }

  get menuList(): Locator {
    return this.screen.getByTestId('list');
  }

  menuItem(label: string): Locator {
    return this.menuList.getByText(label);
  }

  async expectScreenTitle(title: string | RegExp): Promise<void> {
    await expect(this.actionBarTitle(title)).toBeVisible();
  }

  async openMenuItem(label: string, opts?: { scroll?: boolean }): Promise<void> {
    const item = this.menuItem(label);
    if (opts?.scroll) {
      await item.scrollIntoViewIfNeeded({ maxSwipes: 10, direction: 'up' });
    }
    await item.tap();
  }

  async goBack(): Promise<void> {
    await this.screen.goBack();
  }
}

