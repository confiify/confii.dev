const base = { host: "127.0.0.1", port: 8080, log: "info" } as const;

export function mergeDemo(useProduction: boolean, useEnvironment: boolean) {
  return {
    host: useProduction ? "0.0.0.0" : base.host,
    port: useEnvironment ? 9090 : base.port,
    log: useProduction ? "warn" : base.log,
    origins: {
      host: useProduction ? "production.yaml" : "default.yaml",
      port: useEnvironment ? "MYAPP_SERVER__PORT" : "default.yaml",
      log: useProduction ? "production.yaml" : "default.yaml",
    },
  };
}
