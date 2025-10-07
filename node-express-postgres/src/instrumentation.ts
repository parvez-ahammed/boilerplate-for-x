import logger from '@helpers/Logger';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';

const prometheusExporter = new PrometheusExporter(
    { port: 9091, endpoint: '/metrics' },
    () =>
        logger.info('Prometheus scrape endpoint: http://localhost:9091/metrics')
);

const sdk = new NodeSDK({
    traceExporter: new ConsoleSpanExporter(),
    metricReader: prometheusExporter,
    instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
