import { Injectable, signal } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  ensureInitialized,
  fetchAndActivate,
  getValue,
  getRemoteConfig,
  isSupported
} from 'firebase/remote-config';

import type { RemoteConfig } from 'firebase/remote-config';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RemoteConfigService {
  private remoteConfig: RemoteConfig | null = null;
  private initializationPromise: Promise<void> | null = null;

  status = signal<'idle' | 'loading' | 'ready' | 'unsupported' | 'error'>('idle');

  initialize(): Promise<void> {
    if (!this.initializationPromise) {
      this.initializationPromise = this.connect();
    }

    return this.initializationPromise;
  }

  isFeatureEnabled(key: string, defaultValue = false): boolean {
    this.status();

    if (!this.remoteConfig) {
      return defaultValue;
    }

    const value = getValue(this.remoteConfig, key);

    return value.getSource() === 'static'
      ? defaultValue
      : value.asBoolean();
  }

  private async connect(): Promise<void> {
    this.status.set('loading');

    try {
      if (!(await isSupported())) {
        this.status.set('unsupported');
        return;
      }

      const app = getApps().some(app => app.name === '[DEFAULT]')
        ? getApp()
        : initializeApp(environment.firebase);

      this.remoteConfig = getRemoteConfig(app);

      this.remoteConfig.settings = {
        minimumFetchIntervalMillis: environment.production ? 43200000 : 60000,
        fetchTimeoutMillis: 10000
      };

      await ensureInitialized(this.remoteConfig);
      await fetchAndActivate(this.remoteConfig);

      this.status.set('ready');
    } catch (error) {
      console.warn('Error al cargar Remote Config', error);
      this.status.set('error');
    }
  }
}