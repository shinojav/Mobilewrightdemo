import { expect, type Locator, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class AlertDialogsPage extends BasePage {
  readonly okCancelButton: Locator;
  readonly okCancelLongButton: Locator;
  readonly okCancelUltraLongButton: Locator;
  readonly listDialogButton: Locator;
  readonly progressDialogButton: Locator;
  readonly singleChoiceListButton: Locator;
  readonly repeatAlarmButton: Locator;
  readonly sendCallToVoiceMailButton: Locator;
  readonly textEntryButton: Locator;

  readonly dialogTitle: Locator;
  readonly dialogOkButton: Locator;
  readonly dialogCancelButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;

  constructor(screen: Screen) {
    super(screen);
    this.okCancelButton = screen.getByTestId('two_buttons');
    this.okCancelLongButton = screen.getByTestId('two_buttons2');
    this.okCancelUltraLongButton = screen.getByTestId('two_buttons2ultra');
    this.listDialogButton = screen.getByTestId('select_button');
    this.progressDialogButton = screen.getByTestId('progress_button');
    this.singleChoiceListButton = screen.getByTestId('radio_button');
    this.repeatAlarmButton = screen.getByTestId('checkbox_button');
    this.sendCallToVoiceMailButton = screen.getByTestId('checkbox_button2');
    this.textEntryButton = screen.getByTestId('text_entry_button');

    this.dialogTitle = screen.getByTestId('alertTitle');
    this.dialogOkButton = screen.getByTestId('button1');
    this.dialogCancelButton = screen.getByTestId('button2');
    this.usernameInput = screen.getByTestId('username_edit');
    this.passwordInput = screen.getByTestId('password_edit');
  }

  async openFromHome(): Promise<void> {
    const home = new HomePage(this.screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'App' },
      { label: 'Alert Dialogs' },
    ]);
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('App/Alert Dialogs');
    await expect(this.okCancelButton).toBeVisible();
  }
}

