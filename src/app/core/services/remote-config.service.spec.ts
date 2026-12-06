import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { environment } from '../../../environments/environment';
import { RemoteConfigService } from './remote-config.service';

const firebaseMocks = vi.hoisted(() => ({
  isSupported: vi.fn(),
  initializeApp: vi.fn(),
  getApps: vi.fn(),
  getApp: vi.fn(),
  getRemoteConfig: vi.fn(),
  ensureInitialized: vi.fn(),
  fetchAndActivate: vi.fn(),
  getValue: vi.fn()
}));

vi.mock('firebase/app', () => firebaseMocks);
vi.mock('firebase/remote-config', () => firebaseMocks);

describe('RemoteConfigService', () => {
  let service: RemoteConfigService;

  beforeEach(() => {
    vi.resetAllMocks();

    firebaseMocks.isSupported.mockResolvedValue(true);
    firebaseMocks.getApps.mockReturnValue([]);
    firebaseMocks.getRemoteConfig.mockReturnValue({ settings: {} });
    firebaseMocks.ensureInitialized.mockResolvedValue(undefined);
    firebaseMocks.fetchAndActivate.mockResolvedValue(true);

    TestBed.configureTestingModule({});

    service = TestBed.inject(RemoteConfigService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
    expect(service.status()).toBe('idle');
  });

  it('should initialize Firebase', async () => {
    await service.initialize();

    expect(firebaseMocks.initializeApp)
      .toHaveBeenCalledWith(environment.firebase);

    expect(firebaseMocks.ensureInitialized).toHaveBeenCalledOnce();
    expect(firebaseMocks.fetchAndActivate).toHaveBeenCalledOnce();
    expect(service.status()).toBe('ready');
  });

  it('should initialize Firebase only once', async () => {
    await Promise.all([
      service.initialize(),
      service.initialize()
    ]);

    expect(firebaseMocks.initializeApp).toHaveBeenCalledOnce();
    expect(firebaseMocks.fetchAndActivate).toHaveBeenCalledOnce();
  });

  it('should reuse an existing Firebase application', async () => {
    firebaseMocks.getApps.mockReturnValue([
      { name: '[DEFAULT]' }
    ]);

    await service.initialize();

    expect(firebaseMocks.getApp).toHaveBeenCalledOnce();
    expect(firebaseMocks.initializeApp).not.toHaveBeenCalled();
    expect(service.status()).toBe('ready');
  });

  it('should skip initialization when Firebase is unsupported', async () => {
    firebaseMocks.isSupported.mockResolvedValue(false);

    await service.initialize();

    expect(service.status()).toBe('unsupported');
    expect(firebaseMocks.initializeApp).not.toHaveBeenCalled();
    expect(service.isFeatureEnabled('categoriesEnabled', true))
      .toBe(true);
  });

  it('should return the default value before initialization', () => {
    expect(service.isFeatureEnabled('categoriesEnabled', true))
      .toBe(true);

    expect(service.isFeatureEnabled('categoriesEnabled', false))
      .toBe(false);
  });

  it('should return true when a feature is enabled', async () => {
    firebaseMocks.getValue.mockReturnValue({
      getSource: () => 'remote',
      asBoolean: () => true
    });

    await service.initialize();

    expect(service.isFeatureEnabled('categoriesEnabled')).toBe(true);
  });

  it('should return false when a feature is disabled', async () => {
    firebaseMocks.getValue.mockReturnValue({
      getSource: () => 'remote',
      asBoolean: () => false
    });

    await service.initialize();

    expect(service.isFeatureEnabled('categoriesEnabled', true))
      .toBe(false);
  });

  it('should return the default value when a parameter does not exist', async () => {
    firebaseMocks.getValue.mockReturnValue({
      getSource: () => 'static'
    });

    await service.initialize();

    expect(service.isFeatureEnabled('categoriesEnabled', true))
      .toBe(true);
  });

  it('should keep cached values when fetching fails', async () => {
    firebaseMocks.fetchAndActivate.mockRejectedValue(
      new Error('Offline')
    );

    firebaseMocks.getValue.mockReturnValue({
      getSource: () => 'remote',
      asBoolean: () => false
    });

    await service.initialize();

    expect(service.status()).toBe('error');
    expect(service.isFeatureEnabled('categoriesEnabled', true))
      .toBe(false);
  });
});