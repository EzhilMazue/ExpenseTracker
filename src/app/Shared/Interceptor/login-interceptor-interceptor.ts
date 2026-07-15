import { HttpInterceptorFn } from '@angular/common/http';

export const loginInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
   // Skip Login API
  if (req.url.includes('/api/Login')) {
    return next(req);
  }

  let token: string | null = null;

  // Check whether the code is running in the browser
  if (typeof window !== 'undefined') {
    token = window.sessionStorage.getItem('token');
  }

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  return next(req);
};
