import { appConfig } from '@configs/config';

if (appConfig.enableInstrumentation) {
    import('./instrumentation');
}

import('./index');
