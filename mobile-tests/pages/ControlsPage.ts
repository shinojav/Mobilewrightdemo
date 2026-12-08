import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class ControlsPage extends BasePage {
  readonly saveButton: Locator;
  readonly disabledSaveButton: Locator;
  readonly textInput: Locator;
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;
  readonly radioButton1: Locator;
  readonly radioButton2: Locator;
  readonly starCheckbox: Locator;
  readonly toggle1: Locator;
  readonly toggle2: Locator;
  readonly spinner: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.saveButton = screen.getByTestId('button');
    this.disabledSaveButton = screen.getByTestId('button_disabled');
    this.textInput = screen.getByTestId('edit');
    this.checkbox1 = screen.getByTestId('check1');
    this.checkbox2 = screen.getByTestId('check2');
    this.radioButton1 = screen.getByTestId('radio1');
    this.radioButton2 = screen.getByTestId('radio2');
    this.starCheckbox = screen.getByTestId('star');
    this.toggle1 = screen.getByTestId('toggle1');
    this.toggle2 = screen.getByTestId('toggle2');
    this.spinner = screen.getByTestId('spinner1');
  }

  async openLightThemeFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Controls' },
      { label: '1. Light Theme' },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.screen.getByText('Views/Controls/1. Light Theme')).toBeVisible();
    await expect(this.saveButton).toBeVisible();
  }

  async selectPlanet(planetName: string): Promise<void> {
    await this.spinner.tap();
    await this.screen.getByText(planetName).tap();
  }
}

