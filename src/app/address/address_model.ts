import { signal, WritableSignal } from '@angular/core';

export interface AddressModel {
  id?: number;
  city: string;
  street: string;
  houseNumber: number;
}

export function createEmptyAddress(): WritableSignal<AddressModel> {
  return signal<AddressModel>({
    city: '',
    street: '',
    houseNumber: 0,
  });
}
