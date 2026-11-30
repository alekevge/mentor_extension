import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/; 
export const NAME_PATTERN = /^[А-Яа-яЁё]+$/;

export const usernameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = (control.value ?? '') as string;
  if (!value) return null;
  return USERNAME_PATTERN.test(value) ? null : { usernamePattern: true };
};

export const nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = (control.value ?? '') as string;
  if (!value) return null;
  return NAME_PATTERN.test(value) ? null : { namePattern: true };
};