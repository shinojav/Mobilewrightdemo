import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class SearchFilterPage extends BasePage {
  readonly searchInput: Locator;
  readonly resultsList: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.searchInput = screen.getByTestId('search_src_text');
    this.resultsList = screen.getByTestId('list_view');
  }

  resultItem(name: string): Locator {
    return this.resultsList.getByText(name);
  }

  get allResultItems(): Locator {
    return this.resultsList.getByTestId('text1');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Search View', scroll: true },
      { label: 'Filter' },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.screen.getByText('Views/Search View/Filter')).toBeVisible();
    await expect(this.searchInput).toBeVisible();
  }

  async filterBy(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async clearFilter(): Promise<void> {
    await this.searchInput.clear();
  }
}

