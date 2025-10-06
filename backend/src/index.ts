import { AppKernels } from './app';

const bootstrap = async (): Promise<void> => {
    try {
        const appKernels = new AppKernels();
        await appKernels.run();
    } catch (err) {
        console.warn('Bootstrap failed:', err);
        process.exit(1);
    }
};

bootstrap();
