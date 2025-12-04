const { NodeSDK } = require('@opentelemetry/sdk-node');
const { ZipkinExporter } = require('@opentelemetry/exporter-zipkin');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');

const zipkinExporter = new ZipkinExporter({
  url: 'http://localhost:9411/api/v2/spans',
  serviceName: 'todo-service'
});

const sdk = new NodeSDK({
  traceExporter: zipkinExporter,
  instrumentations: [getNodeAutoInstrumentations()]
});

sdk.start();
