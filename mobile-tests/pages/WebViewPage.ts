import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class WebViewPage extends BasePage {
  readonly webViewContainer: Locator;
  readonly headingText: Locator;
  readonly linkText: Locator;
  readonly textbox: Locator;
  readonly otherPageText: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.webViewContainer = screen.getByType('android.webkit.WebView');
    this.headingText = screen.getByText('This page is a Selenium sandbox');
    this.linkText = screen.getByText('i am a link');
    this.textbox = screen.getByTestId('i_am_a_textbox');
    this.otherPageText = screen.getByText('I am some other page content');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'WebView', scroll: true },
    ]);
    // Give Android's WebView initialization a moment before polling device.dump.ui
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('Views/WebView');
    await expect(this.webViewContainer.first()).toBeVisible();
  }
}
