// import {
//   HttpEvent,
//   HttpHandler,
//   HttpInterceptor,
//   HttpParams,
//   HttpRequest,
// } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { authService } from './auth.service';
// import { exhaustMap, take } from 'rxjs/operators';

// @Injectable()
// export class authInterceptorService implements HttpInterceptor {
//   constructor(private authService: authService) {}
//   intercept(req: HttpRequest<any>, next: HttpHandler) {
//     return this.authService.user.pipe(
//       take(1),
//       exhaustMap((user) => {
//         if (
//           req.url ===
//           'https://angularproject-47adc-default-rtdb.asia-southeast1.firebasedatabase.app/recipes.json'
//         ) {
//           const modifiedReq = req.clone({
//             params: new HttpParams().set('auth', user.token),
//           });
//           return next.handle(modifiedReq);
//         } else {
//           return next.handle(req);
//         }
//       })
//     );
//     //return next.handle
//   }
// }
