import { PresentationKernel } from './presentation/kernel';

import type { AppOptions } from './config';

export class AppServices {
  readonly presentation: PresentationKernel;

  constructor(options: AppOptions) {
      this.presentation = new PresentationKernel(options);
  }

  async run(): Promise<void> {
      await this.presentation.run();
  }

  async shutdown(): Promise<void> {
      await this.presentation.shutdown();
  }
}
