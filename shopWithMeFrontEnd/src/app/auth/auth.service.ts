// import { HttpClient, HttpErrorResponse, HttpResponse } from "@angular/common/http";
// import { Injectable } from "@angular/core";
// import { BehaviorSubject, throwError } from "rxjs";
// import { catchError, tap } from "rxjs/operators";
// import { User } from "./user.model";
// import { ActivatedRoute, Router } from "@angular/router";

// export interface authResponseData{ //setting up an  interface so we could tell http client module what type of response data we are expecting else it will of type any
//     idToken:string, //A Firebase Auth ID token for the newly created user.
//     email:string,   //The email for the newly created user.
//     refreshToken:string,  //A Firebase Auth refresh token for the newly created user.
//     expiresIn:string,   //The number of seconds in which the ID token expires.
//     localId:string     //The uid of the newly created user.
//     registered?:boolean //Whether the email is for an existing account.
// }

// @Injectable({providedIn:'root'})
// export class authService {

//     private tokenExpirationTimeOut:any;
//     //   user = new Subject<User>(); //Its just a normal subject where we can fetch changes whenver it happens
//     user = new BehaviorSubject<User>(null); //It give subscriber immediate access to the previous value if it has not subsribe at the time when value was emitted it must also have the initialise value as in starting its null
//     constructor(private http:HttpClient,private router:Router, private ActivatedRoute:ActivatedRoute){}
//     signup(email:string,password:string){
//         return this.http.post<authResponseData>('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+environment.firebaseAPIKey,
//         {
//         email:email,
//         password:password,
//         returnSecureToken:true
//         }).pipe(
//             catchError(this.HandleError),
//             tap(
//                 resData => {this.ResponseHandle(resData.email,resData.localId,resData.idToken,+resData.expiresIn)}
//                 )
//             )

//     }

//     Login(email:string,password:string){
//         // return this.http.post<authResponseData>('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+environment.firebaseAPIKey,
//         // {
//         // email:email,
//         // password:password,
//         // returnSecureToken:true
//         // }).pipe(
//         //     catchError(this.HandleError),
//         //     tap(
//         //         resData => {this.ResponseHandle(resData.email,resData.localId,resData.idToken,+resData.expiresIn)}
//         //     )
//         // )
//     }

//     LogOut(){
//         this.user.next(null);
//         localStorage.removeItem('userData');
//         this.router.navigate(['/auth']);
//         if(this.tokenExpirationTimeOut){
//             clearTimeout(this.tokenExpirationTimeOut);
//         }
//         this.tokenExpirationTimeOut = null;
//     }

//     AutoLogin(){
//         // const userData:{
//         //     email:string,
//         //     id:string,
//         //     _token:string,
//         //     _tokenExpirationDate: string
//         // } = JSON.parse(localStorage.getItem('userData'));

//         // if(!userData){
//         //     return;
//         // }

//         // const loadUser = new User(
//         //     userData.email,
//         //     userData.id,
//         //     userData._token,
//         //     new Date(userData._tokenExpirationDate))
//         // if(loadUser.token){
//         //     this.user.next(loadUser);
//         //     const expirationDuration = new Date(userData._tokenExpirationDate).getTime()-new Date().getTime();
//         //     this.AutoLogOut(expirationDuration)
//         // }

//     }

//     AutoLogOut(ExpirationDuration:number){
//        this.tokenExpirationTimeOut=setTimeout(
//             ()=>{
//                 this.LogOut();
//             },
//             ExpirationDuration)
//     }

//     private HandleError(errorRes:HttpErrorResponse){
//         let errorMessage = '';
//         console.log(errorRes);

//             // if(!errorRes.error || !errorRes.error.error){
//             //     return throwError(errorMessage);
//             // }
//             // switch(errorRes.error.error.message){
//             //     case 'EMAIL_EXISTS':
//             //       errorMessage = 'The email address is already in use by another account';
//             //       break
//             //     case "OPERATION_NOT_ALLOWED":
//             //         errorMessage= 'Password sign-in is disabled for this project.'
//             //         break
//             //     case  'TOO_MANY_ATTEMPTS_TRY_LATER':
//             //         errorMessage='We have blocked all requests from this device due to unusual activity. Try again later.'
//             //         break
//             //     case 'EMAIL_NOT_FOUND':
//             //         errorMessage = 'There is no user record corresponding to this identifier. The user may have been deleted.'
//             //         break
//             //     case 'INVALID_PASSWORD':
//             //         errorMessage ='The password is invalid or the user does not have a password.'
//             //         break
//             //     case 'USER_DISABLED':
//             //         errorMessage = 'The user account has been disabled by an administrator.'
//             //         break
//             //     case 'INVALID_LOGIN_CREDENTIALS':
//             //         errorMessage = 'Invalid login credientials'
//             //         break
//             //     default:
//             //         errorMessage = 'Unexpected error Occuered'
//             //   }
//             return throwError(errorMessage);

//     }

//     ResponseHandle(email:string, localId:string, idToken:string, expiresIn:number){
//         const Expiration_date = new Date(new Date().getTime()+ expiresIn*1000);
//         const user = new User(email,localId,idToken,Expiration_date) //Cobenting in number +res.body.expiresIn
//         this.user.next(user);
//         this.AutoLogOut(expiresIn*1000);
//         localStorage.setItem('userData',JSON.stringify(user));
//         this.router.navigate(['/recipie'])
//     }

// }
