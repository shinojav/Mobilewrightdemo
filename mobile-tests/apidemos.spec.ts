import { test, expect } from '@mobilewright/test';

test('Verify ApiDemos application launches', async ({ screen }) => {

  await expect(screen.getByText('API Demos')).toBeVisible();

});