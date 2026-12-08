import { test, expect } from '@mobilewright/test';
import { API_DEMOS_CATEGORIES, HomePage } from './pages/HomePage';

test.describe('ApiDemos Navigation & Lists', () => {
  test.beforeEach(() => {
    test.setTimeout(60_000);
  });

  test('NAV-01: displays home header and all top-level categories', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();

    for (const category of API_DEMOS_CATEGORIES) {
      await expect(home.menuItem(category)).toBeVisible();
    }
  });

  test('NAV-02: drills down into App -> Alert Dialogs and navigates back home', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();

    await home.openCategory('App');
    await expect(home.menuItem('Alert Dialogs')).toBeVisible();

    await home.openMenuItem('Alert Dialogs');
    await home.expectScreenTitle('App/Alert Dialogs');

    await home.goBack();
    await expect(home.menuItem('Alert Dialogs')).toBeVisible();

    await home.goBack();
    await home.expectLoaded();
  });

  test('NAV-03: scrolls Views list to reveal off-screen demos', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.openCategory('Views');

    await home.openMenuItem('Visibility', { scroll: true });
    await home.expectScreenTitle('Views/Visibility');
  });

  test('NAV-04: expands and collapses group in Expandable Lists', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Expandable Lists' },
      { label: '1. Custom Adapter' },
    ]);

    await home.expectScreenTitle('Views/Expandable Lists/1. Custom Adapter');
    const peopleGroup = screen.getByText('People Names');
    await expect(peopleGroup).toBeVisible();

    await peopleGroup.tap();
    await expect(screen.getByText('Arnold')).toBeVisible();
    await expect(screen.getByText('David')).toBeVisible();

    await peopleGroup.tap();
    await expect(screen.getByText('Arnold')).toBeHidden();
  });

  test('NAV-05: switches tabs in Views -> Tabs -> 1. Content By Id', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'Views' },
      { label: 'Tabs', scroll: true },
      { label: '1. Content By Id' },
    ]);

    await home.expectScreenTitle('Views/Tabs/1. Content By Id');
    await expect(screen.getByTestId('view1')).toHaveText('tab1');

    await screen.getByText('TAB2').tap();
    await expect(screen.getByTestId('view2')).toHaveText('tab2');

    await screen.getByText('TAB1').tap();
    await expect(screen.getByTestId('view1')).toHaveText('tab1');
  });

  test('NAV-07: handles removing tabs safely when no tabs exist', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'App' },
      { label: 'Action Bar' },
      { label: 'Action Bar Tabs' },
    ]);

    await home.expectScreenTitle('App/Action Bar/Action Bar Tabs');

    const addTab = screen.getByTestId('btn_add_tab');
    const removeLastTab = screen.getByTestId('btn_remove_tab');
    const removeAllTabs = screen.getByTestId('btn_remove_all_tabs');

    await removeLastTab.tap();
    await removeAllTabs.tap();
    await expect(addTab).toBeVisible();
  });

  test('NAV-06: toggles Action Bar tab mode and adds/removes tabs', async ({ screen }) => {
    const home = new HomePage(screen);
    await home.expectLoaded();
    await home.navigatePath([
      { label: 'App' },
      { label: 'Action Bar' },
      { label: 'Action Bar Tabs' },
    ]);

    await home.expectScreenTitle('App/Action Bar/Action Bar Tabs');

    const addTab = screen.getByTestId('btn_add_tab');
    const removeLastTab = screen.getByTestId('btn_remove_tab');
    const toggleTabMode = screen.getByTestId('btn_toggle_tabs');
    const removeAllTabs = screen.getByTestId('btn_remove_all_tabs');

    await toggleTabMode.tap();
    await addTab.tap();
    await addTab.tap();
    await expect(screen.getByText('Tab 0')).toBeVisible();
    await expect(screen.getByText('Tab 1')).toBeVisible();

    await removeLastTab.tap();
    await expect(screen.getByText('Tab 1')).toBeHidden();

    await removeAllTabs.tap();
    await expect(screen.getByText('Tab 0')).toBeHidden();
  });
});

