import { test, expect } from '@mobilewright/test';
import { ControlsPage } from './pages/ControlsPage';
import { HomePage } from './pages/HomePage';
import { RadioGroupPage } from './pages/RadioGroupPage';
import { SwitchesPage } from './pages/SwitchesPage';
import { TextFieldsPage } from './pages/TextFieldsPage';

test.describe('ApiDemos Controls, Inputs & Selections', () => {
  test.beforeEach(() => {
    test.setTimeout(60_000);
  });

  test('UI-01: toggles button state on Views -> Buttons', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Buttons' },
    ]);

    await home.expectScreenTitle('Views/Buttons');
    await expect(screen.getByTestId('button_normal')).toBeVisible();
    await expect(screen.getByTestId('button_small')).toBeVisible();

    const toggle = screen.getByTestId('button_toggle');
    await expect(toggle).toHaveText('OFF');

    await toggle.tap();
    await expect(toggle).toHaveText('ON');

    await toggle.tap();
    await expect(toggle).toHaveText('OFF');
  });

  test('UI-02 & UI-03: interacts with Light Theme controls and verifies disabled Save button', async ({ screen }) => {
    const controls = new ControlsPage(screen);
    await controls.openLightThemeFromHome();

    await expect(controls.saveButton).toBeEnabled();
    await expect(controls.disabledSaveButton).toBeDisabled();

    await controls.textInput.fill('Mobilewright Android');
    await expect(controls.textInput).toHaveValue('Mobilewright Android');
    await screen.keyboard.hide();

    await controls.checkbox1.check();
    await expect(controls.checkbox1).toBeChecked();

    await controls.checkbox2.check();
    await expect(controls.checkbox2).toBeChecked();

    await controls.radioButton2.check();
    await expect(controls.radioButton2).toBeChecked();

    await controls.starCheckbox.check();
    await expect(controls.starCheckbox).toBeChecked();

    await controls.toggle1.tap();
    await expect(controls.toggle1).toHaveText('ON');

    await controls.selectPlanet('Earth');
    await expect(controls.spinner.getByText('Earth')).toBeVisible();
  });

  test('UI-04: changes and clears selection in Radio Group', async ({ screen }) => {
    const radioPage = new RadioGroupPage(screen);
    await radioPage.openFromHome();

    // Default selection is Lunch
    await expect(radioPage.lunchRadio).toBeChecked();
    await expect(radioPage.choiceText).toContainText('You have selected:');

    await radioPage.breakfastRadio.check();
    await expect(radioPage.breakfastRadio).toBeChecked();
    await expect(radioPage.lunchRadio).not.toBeChecked();

    await radioPage.clearButton.tap();
    await expect(radioPage.breakfastRadio).not.toBeChecked();
    await expect(radioPage.choiceText).toHaveText('You have selected: (none)');

    await radioPage.dinnerRadio.check();
    await expect(radioPage.dinnerRadio).toBeChecked();
    await expect(radioPage.choiceText).not.toHaveText('You have selected: (none)');
  });

  test('UI-05: verifies initial switch states and toggles monitored switch', async ({ screen }) => {
    const switchesPage = new SwitchesPage(screen);
    await switchesPage.openFromHome();

    await expect(switchesPage.standardSwitch).not.toBeChecked();
    await expect(switchesPage.defaultOnSwitch).toBeChecked();
    await expect(switchesPage.monitoredSwitch).not.toBeChecked();

    await switchesPage.monitoredSwitch.check();
    await expect(switchesPage.monitoredSwitch).toBeChecked();

    await switchesPage.monitoredSwitch.uncheck();
    await expect(switchesPage.monitoredSwitch).not.toBeChecked();
  });

  test('UI-07 & UI-08: fills, clears, and handles edge strings in TextFields', async ({ screen }) => {
    const textFields = new TextFieldsPage(screen);
    await textFields.openFromHome();

    // Positive: live echo input + clear
    await textFields.echoInput.fill('Hello ApiDemos');
    await expect(textFields.echoDisplay).toHaveText('Hello ApiDemos');

    await textFields.echoInput.clear();
    await expect(textFields.echoInput).toHaveValue('');

    // Edge / Negative-style: special characters and whitespace in distinct fields
    await textFields.hintInput.fill('!@#$%^&*()_+-= 12345');
    await expect(textFields.hintInput).toHaveValue('!@#$%^&*()_+-= 12345');

    await textFields.secondInput.fill('Second field');
    await expect(textFields.secondInput).toHaveValue('Second field');

    // Boundary: edit3 enforces an 11-character limit in ApiDemos TextFields
    await textFields.firstEdit3Input.fill('First edit3 field');
    await expect(textFields.firstEdit3Input).toHaveValue('First edit3');

    await textFields.secondEdit3Input.fill('Short');
    await expect(textFields.secondEdit3Input).toHaveValue('Short');
  });
});

