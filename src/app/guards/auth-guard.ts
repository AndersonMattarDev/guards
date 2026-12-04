import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';

export const AuthGuard: CanActivateFn = () => {
  const hasToken =
    isPlatformBrowser(inject(PLATFORM_ID)) &&
    !!localStorage.getItem('token');
  console.log(hasToken);
  return true;
};
