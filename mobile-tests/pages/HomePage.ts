import { expect, type Screen } from 'mobilewright';
import { BasePage } from './BasePage';

export const API_DEMOS_CATEGORIES = [
  "Access'ibility",
  'Accessibility',
  'Animation',
  'App',
  'Content',
  'Graphics',
  'Media',
  'NFC',
  'OS',
  'Preference',
  'Text',
  'Views',
] as const;

export type ApiDemosCategory = (typeof API_DEMOS_CATEGORIES)[number];

export class HomePage extends BasePage {
  constructor(screen: Screen) {
    super(screen);
  }

  async expectLoaded(): Promise<void> {
    await this.expectScreenTitle('API Demos');
    await expect(this.menuList).toBeVisible();
  }

  async openCategory(category: ApiDemosCategory): Promise<void> {
    await this.openMenuItem(category);
  }

  async navigatePath(steps: Array<{ label: string; scroll?: boolean }>): Promise<void> {
    for (const step of steps) {
      await this.openMenuItem(step.label, { scroll: step.scroll });
    }
  }
}

