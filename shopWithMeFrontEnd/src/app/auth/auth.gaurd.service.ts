// import { Injectable } from '@angular/core';
// import {
//   ActivatedRouteSnapshot,
//   CanActivate,
//   CanActivateFn,
//   Router,
//   RouterStateSnapshot,
//   UrlTree,
// } from '@angular/router';
// import { Observable } from 'rxjs';
// //import { authService } from '../service/auth.service';
// import { map, take } from 'rxjs/operators';
// import { AuthService } from '@auth0/auth0-angular';
// @Injectable({ providedIn: 'root' })
// export class AuthGuard implements CanActivate {
//   constructor(private authService: AuthService, private router: Router) {}
//   canActivate(
//     route: ActivatedRouteSnapshot,
//     state: RouterStateSnapshot
//   ):
//     | boolean
//     | UrlTree
//     | Observable<boolean | UrlTree>
//     | Promise<boolean | UrlTree> {
//     return this.authService.user$.pipe(
//       take(1),
//       map((user) => {
//         const isAuth = !!user; //will return true if we can have a user so we can activate are route and false if dont have so we cannot go at that route
//         if (isAuth) {
//           return true;
//         }
//         return this.router.createUrlTree(['/auth']);
//       })
//       // tap(isAuth => {
//       //      if (!isAuth) {
//       //     this.router.navigate(['/auth']);
//       //   }
//       // })
//       //URL Tree helps to redirect to url if we are not acuthenticated to go on the URL
//     );
//   }
// }
