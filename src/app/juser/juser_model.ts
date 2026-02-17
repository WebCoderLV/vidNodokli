import { signal, WritableSignal } from '@angular/core';
import { minLength, pattern, required, SchemaPathTree, validateHttp } from '@angular/forms/signals';

export interface UserModel {
  id?: number;
  userName: string;
  email: string;
  children: CildrenModel[];
}

export interface CildrenModel {
  id?: number;
  childName: string;
  age: number;
}

export function createEmptyUser(): WritableSignal<UserModel> {
  return signal<UserModel>({
    userName: '',
    email: '',
    children: [{ childName: '', age: 0 }],
  });
}

export function validateUser(s: SchemaPathTree<UserModel>) {
  required(s.userName, { message: 'User Name is required' });
  required(s.email, { message: 'Email is required' });
  minLength(s.email, 3, { message: 'User Name must be at least 3 characters long' });
  pattern(s.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
    message: 'Email must be a valid email address',
  });
  validateHttp(s.email, {
    request: ({ value }) => {
      const trimEmail = value().trim();
      return `http://localhost:8088/api/v1/check/${trimEmail}`;
    },
    onSuccess: (response) => {
      if (response) {
        console.log('Email already exists' + response);
        return {
          kind: 'emailExists',
          message: 'Email already exists',
        };
      }
      console.log('Email is valid' + response);
      return undefined;
    },
    onError: (err) => ({
      kind: 'serverError',
      message: 'Server error occurred while validating email',
    }),
  });
}
