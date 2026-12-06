import { Injectable } from '@angular/core';
import { storageKey } from '../constants/list.constants';
import { ListState } from '../models/list.models';

@Injectable({ providedIn: 'root' })
export class ListStorageService {

  readState(): ListState | null {
    const data = localStorage.getItem(storageKey);

    return data === null ? null : JSON.parse(data);
  }

  writeState(state: ListState): void {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }
}