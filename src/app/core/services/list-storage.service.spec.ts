import { TestBed } from '@angular/core/testing';
import { storageKey } from '../constants/list.constants';
import { ListState } from '../models/list.models';
import { ListStorageService } from './list-storage.service';

describe('ListStorageService', () => {
  let service: ListStorageService;

  const state: ListState = {
    version: 1,
    tasks: [
      {
        id: 'one',
        title: 'Demo',
        completed: false,
        categoryId: 'work',
        createdAt: 1
      }
    ],
    categories: [
      {
        id: 'work',
        name: 'Trabajo',
        color: 'purple'
      }
    ]
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListStorageService);
    localStorage.removeItem(storageKey);
  });

  afterEach(() => {
    localStorage.removeItem(storageKey);
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should return null when there is no stored state', () => {
    expect(service.readState()).toBeNull();
  });

  it('should save the state in localStorage', () => {
    service.writeState(state);

    expect(localStorage.getItem(storageKey))
      .toBe(JSON.stringify(state));
  });

  it('should read the stored state', () => {
    localStorage.setItem(storageKey, JSON.stringify(state));

    expect(service.readState()).toEqual(state);
  });

  it('should save and read an empty state', () => {
    const emptyState: ListState = {
      version: 1,
      tasks: [],
      categories: []
    };

    service.writeState(emptyState);

    expect(service.readState()).toEqual(emptyState);
  });

  it('should throw an error when stored JSON is invalid', () => {
    localStorage.setItem(storageKey, 'invalid json');

    expect(() => service.readState()).toThrow();
    expect(localStorage.getItem(storageKey)).toBe('invalid json');
  });
});