import { test, expect } from '@mobilewright/test';
import { AlertDialogsPage } from './pages/AlertDialogsPage';

test.describe('ApiDemos Alert Dialogs', () => {
  test.beforeEach(() => {
    test.setTimeout(60_000);
  });

  test('DLG-01: accepts OK Cancel dialog using waitForEvent("dialog")', async ({ screen }) => {
    const alerts = new AlertDialogsPage(screen);
    await alerts.openFromHome();

    const dialogPromise = screen.waitForEvent('dialog');
    await alerts.okCancelButton.tap();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('confirm');
    expect(dialog.title()).toContain('Lorem ipsum dolor sit');
    expect(dialog.buttons()).toEqual(['Cancel', 'OK']);

    await dialog.accept();
    await alerts.expectLoaded();
  });

  test('DLG-02: dismisses OK Cancel dialog via Cancel button', async ({ screen }) => {
    const alerts = new AlertDialogsPage(screen);
    await alerts.openFromHome();

    const dialogPromise = screen.waitForEvent('dialog');
    await alerts.okCancelButton.tap();
    const dialog = await dialogPromise;

    await dialog.dismiss();
    await alerts.expectLoaded();
  });

  test('DLG-03: enters credentials with masked password in Text Entry dialog and submits/cancels', async ({ screen }) => {
    const alerts = new AlertDialogsPage(screen);
    await alerts.openFromHome();

    await alerts.textEntryButton.tap();
    await expect(alerts.dialogTitle).toHaveText('Text Entry dialog');

    await alerts.usernameInput.fill('qa_learner');
    await alerts.passwordInput.fill('s3cr3t-pass', { mask: true });
    await expect(alerts.usernameInput).toHaveValue('qa_learner');

    await alerts.dialogOkButton.tap();
    await expect(alerts.dialogTitle).toBeHidden();
    await alerts.expectLoaded();

    // Negative / Cancel path
    await alerts.textEntryButton.tap();
    await expect(alerts.dialogTitle).toHaveText('Text Entry dialog');
    await alerts.usernameInput.fill('discarded_user');
    await alerts.dialogCancelButton.tap();
    await expect(alerts.dialogTitle).toBeHidden();
  });

  test('DLG-04: selects items in List dialog and Single choice list', async ({ screen }) => {
    const alerts = new AlertDialogsPage(screen);
    await alerts.openFromHome();

    // List dialog (action sheet style)
    await alerts.listDialogButton.tap();
    await expect(alerts.dialogTitle).toHaveText('Header title');
    await screen.getByText('Command two').tap();
    await expect(screen.getByText(/You selected: 1 , Command two/)).toBeVisible();
    await screen.goBack();

    // Single choice list
    await alerts.singleChoiceListButton.tap();
    await expect(alerts.dialogTitle).toHaveText('Single choice list');
    const satellite = screen.getByText('Satellite');
    await expect(screen.getByText('Map')).toBeChecked();
    await satellite.tap();
    await expect(satellite).toBeChecked();
    await alerts.dialogOkButton.tap();
    await expect(alerts.dialogTitle).toBeHidden();
  });
});

