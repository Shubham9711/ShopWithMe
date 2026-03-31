import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-validation-message',
  standalone: true,
  imports: [NgIf],
  template: `
    <div
      *ngIf="control?.invalid && (control.dirty || control.touched)"
      class="text-danger small"
    >
      <div
        *ngIf="control?.errors?.['required'] || control.errors?.['notOnlyWhitespace']"
      >
        This field is required.
      </div>
      <div *ngIf="control?.errors?.['pattern']">Invalid format.</div>
      <div *ngIf="control?.errors?.['minlength']">Too short.</div>
      <div *ngIf="control?.errors?.['maxlength']">Too long.</div>
    </div>
  `,
})
export class ValidationMessageComponent {
  @Input() control!: AbstractControl;
}
