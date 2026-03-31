import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
//import { authResponseData, authService } from './auth.service';
import { Observable } from 'rxjs';
import { loadingSpinnerComponent } from '../common/loaded-Spinner/loading-spinner.component';
import { AlertComponent } from '../common/alert/alert.component';
import { NgIf } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-auth',
  imports: [loadingSpinnerComponent, AlertComponent, NgIf, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'],
})
export class AuthComponent implements OnInit {
  LoginOrSignupMode: boolean = false;
  isLoading: boolean = false;
  err: string | null = '';
  ngForm: NgForm;
  AuthService = inject(AuthService);

  isAuthenticated: boolean;
  ngOnInit(): void {
    this.AuthService.isAuthenticated$.subscribe((authenticated: boolean) => {
      this.isAuthenticated = authenticated;
      console.log('User is authenticated: ', this.isAuthenticated);
    });
  }

  OnSwitchingMode() {
    this.LoginOrSignupMode = !this.LoginOrSignupMode;
  }

  onHandleError() {
    this.err = null;
    this.isLoading = false;
  }

  onSubmit(loginForm: NgForm) {
    if (!loginForm.valid) {
      return;
    }
    const email = loginForm.value.email;
    const password = loginForm.value.pass;
    let authObs: Observable<any>;
    this.isLoading = true;
    if (this.LoginOrSignupMode) {
      authObs = this.AuthService.user$;
    } else {
      authObs = this.AuthService.appState$;
    }
    authObs.subscribe(
      (response) => {
        this.isLoading = false;
      },
      (error) => {
        this.err = error;
        this.isLoading = true;
      }
    );
    loginForm.reset();
  }
}
