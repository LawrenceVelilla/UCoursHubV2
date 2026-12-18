import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns an ok health payload', () => {
    const controller = new HealthController();
    const result = controller.check();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('ucoursehub-api');
    expect(typeof result.timestamp).toBe('string');
  });
});
