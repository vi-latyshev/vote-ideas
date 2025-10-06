import { readFileSync } from 'fs';
import { join } from 'path';
import { merge } from 'lodash';
import assert from 'assert';

import { AppServices } from './services';

import type { AppConfig } from './config';

const DEFAULT_FILE_NAME = 'default';

export class AppKernels {
  readonly services: AppServices;
  readonly config: AppConfig;

  private _runningEndCallback: (() => void) | null = null;

  constructor() {
      const environment = AppKernels.getEnvironment();

      this.config = AppKernels.loadConfig(environment);
      this.services = new AppServices({
          environment,
          config: this.config,
      });

      this.setupGracefulShutdown();
  }

  async run(): Promise<void> {
      const startTime = performance.now();

      // eslint-disable-next-line no-async-promise-executor
      return new Promise(async (resolve, reject) => {
          try {
              await this.services.run();

              const duration = ((performance.now() - startTime) / 1000).toFixed(2);
              this._runningEndCallback = resolve;

              console.log(`Application started successfully in ${duration}s`);
          } catch (error) {
              console.error('Error during run:', error);
              reject(error);
          }
      });
  }

  async shutdown(): Promise<void> {
      assert(this._runningEndCallback, 'Application is not running');

      await this.services.shutdown();

      const runningEndCallback = this._runningEndCallback;
      this._runningEndCallback = null;
      runningEndCallback?.();

      console.log('Application shut down successfully');
  }

  // eslint-disable-next-line class-methods-use-this
  private setupGracefulShutdown(): void {
      process.on('SIGTERM', async () => {
          console.log('Received SIGTERM, shutting down gracefully...');
          await this.gracefulExit();
      });

      process.on('SIGINT', async () => {
          console.log('Received SIGINT, shutting down gracefully...');
          await this.gracefulExit();
      });

      process.on('uncaughtException', async (error) => {
          console.error('Uncaught Exception:', error);
          //   process.exit(1);
      });

      process.on('unhandledRejection', async (reason, promise) => {
          console.error('Unhandled Rejection at:', promise, 'reason:', reason);
          //   process.exit(7);
      });
  }

  private async gracefulExit(): Promise<void> {
      let timeout: NodeJS.Timeout | null = null;
      try {
          await Promise.race([
              this.shutdown(),
              new Promise((_, reject) => {
                  timeout = setTimeout(
                      reject,
                      10000,
                      new Error('Failed to shutdown after graceful exit timeout')
                  );
                  timeout.unref();
              }),
          ]);
      } catch (error) {
          console.error('Unable to shutdown', error);
          process.exit(1);
      }

      if (timeout) {
          clearTimeout(timeout);
      }
      console.log('shutdown finished');
      process.exit(0);
  }

  private static loadConfig(environment: string): AppConfig {
      const configDir = join(process.cwd(), 'config');

      const defaultConfigPath = join(configDir, `${DEFAULT_FILE_NAME}.json`);
      const defaultConfig: AppConfig = JSON.parse(readFileSync(defaultConfigPath, 'utf-8'));

      const envConfigPath = join(configDir, `${environment}.json`);
      let envConfig: Partial<AppConfig> = {};

      try {
          envConfig = JSON.parse(readFileSync(envConfigPath, 'utf-8'));
      } catch (error) {
          console.log(`Config file ${environment}.json not found, using defaults`);
      }

      return merge(defaultConfig, envConfig);
  }

  private static getEnvironment(): string {
      return process.env.CONFIG_ENV || 'default';
  }
}
