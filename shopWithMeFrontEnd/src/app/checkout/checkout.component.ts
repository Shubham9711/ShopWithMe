import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { state } from '../common/states.model';
import { country } from '../common/country.model';
import { CountriesAndStatesService } from '../service/countries-and-states.service';
import { cardService } from '../service/card.service';
import { ValidationMessageComponent } from '../common/app-validation-message.component';
import { WhiteSpaceValidators } from '../common/WhiteSpaceValidators';
import { CartService } from '../service/cart.service';
import { CartItem } from '../common/cartItem.model';
import { CheckoutService } from '../service/checkout.service';
import { Router } from '@angular/router';
import { customer } from '../common/customer.model';
import { purchase } from '../common/purchase.model';
import { Order } from '../common/order.model';
import { OrderItem } from '../common/order-item.model';
import { address } from '../common/address.model';
import { response } from 'express';
import { log } from 'console';

@Component({
  selector: 'app-checkout',
  imports: [
    ReactiveFormsModule,
    NgFor,
    ValidationMessageComponent,
    CommonModule,
  ],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  public state: state[];
  public countries: country[];
  private CountStatesService = inject(CountriesAndStatesService);
  private DateService = inject(cardService);
  private cartService = inject(CartService);
  private router = inject(Router);
  private checkoutService = inject(CheckoutService);
  creditCardYears: number[] = [];
  creditCardMonths: number[] = [];
  public totalQuantity: number = 0;
  public TotalValue: number = 0;
  public shippingChrg = 5;
  public cartItem: CartItem[] = [];

  ngOnInit() {
    this.Initform();
    this.listStatesAndCountires();
    const startMonth: number = new Date().getMonth() + 1;
    this.DateService.getCreditCardYears().subscribe((data) => {
      this.creditCardYears = data;
    });

    this.DateService.getCreditCardMonths(startMonth).subscribe((data) => {
      this.creditCardMonths = data;
    });

    this.checkoutForm
      .get('shippingAddress.country')
      ?.valueChanges.subscribe((countryName) => {
        this.loadStatesForCountry(countryName);
      });
    this.reviewCartDetails();
  }

  Initform() {
    let BuyerFirstName: string = '';
    let BuyerLastName: string = '';
    let BuyerEmail: string = '';

    this.checkoutForm = new FormGroup({
      customer: new FormGroup({
        firstName: new FormControl(BuyerFirstName, [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        LastName: new FormControl(BuyerLastName, [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        email: new FormControl(BuyerEmail, [
          Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
      }),
      shippingAddress: new FormGroup({
        houseNo: new FormControl('', [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        street: new FormControl('', [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        city: new FormControl('', [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        state: new FormControl('', [Validators.required]),
        country: new FormControl('', [Validators.required]),
        zipcode: new FormControl(0, [Validators.required]),
      }),
      payment: new FormGroup({
        CardPersonName: new FormControl('', [
          Validators.required,
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        cardNumber: new FormControl('', [
          Validators.required,
          Validators.maxLength(16),
          Validators.minLength(16),
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
        expiryMonth: new FormControl('', [Validators.required]),
        expiryYear: new FormControl('', [Validators.required]),
        cvv: new FormControl('', [
          Validators.required,
          Validators.maxLength(3),
          Validators.minLength(3),
          WhiteSpaceValidators.notOnlyWhitespace,
        ]),
      }),
    });
  }

  listStatesAndCountires() {
    this.CountStatesService.CountryList.subscribe((data) => {
      this.countries = data;
    });
  }

  loadStatesForCountry(countryName: string) {
    const selectedCountry = this.countries.find(
      (c) => c.countryName === countryName
    );
    if (!selectedCountry) return;
    this.CountStatesService.CountryBasesStatesList(
      selectedCountry.id
    ).subscribe((data) => {
      this.state = data;
    });
  }

  handleKeydown(event: KeyboardEvent, nextInput: HTMLInputElement): void {
    if (event.shiftKey && event.key === 'Enter') {
      event.preventDefault(); // Prevent default behavior (e.g., newline in textarea)
      nextInput.focus(); // Move focus to the next input
    }
  }

  onSubmit() {
    console.log(this.checkoutForm);

    if (this.checkoutForm.invalid) {
      console.log('invalid');

      this.checkoutForm.markAsUntouched();
      return;
    }
    console.log('saving to database');
    //setting up customer
    let cust = new customer();
    cust.email = this.checkoutForm.get('customer.email')?.value;
    cust.firstName = this.checkoutForm.get('customer.firstName')?.value;
    cust.lastName = this.checkoutForm.get('customer.LastName')?.value;

    let shippingAddress = new address();
    let billingAddress = new address();

    shippingAddress.city = this.checkoutForm.get('shippingAddress.city')?.value;
    shippingAddress.street = this.checkoutForm.get(
      'shippingAddress.street'
    )?.value;
    shippingAddress.state = this.checkoutForm.get(
      'shippingAddress.state'
    )?.value;
    shippingAddress.country = this.checkoutForm.get(
      'shippingAddress.country'
    )?.value;
    shippingAddress.zipCode = this.checkoutForm.get(
      'shippingAddress.zipcode'
    )?.value;

    billingAddress = { ...shippingAddress };

    //setting up order
    let order = new Order();
    order.totalPrice = this.TotalValue;
    order.totalQuantity = this.totalQuantity;

    //getting cartItems and setting up order Items;
    const cartItems = this.cartService.cartItems;
    let Items: OrderItem[] = [];
    for (const item of cartItems) Items.push(new OrderItem(item));
    // or let Items:OrderItem[] = cartItems.map(item => new new OrderItem(item));

    //setting up purchase
    const purch = new purchase();
    purch.customer = cust;
    purch.billingAddress = billingAddress;
    purch.shippingAddress = shippingAddress;
    purch.order = order;
    purch.orderItems = Items;
    console.log(purch);
    this.checkoutService.placeOrder(purch).subscribe({
      next: (response) => {
        alert(
          `order placed and tracing id is : ${response.orderTrackingNumber}`
        );
        this.resetCart();
      },
      error: (err) => {
        alert(`error occured : ${err.message}`);
      },
    });
  }
  resetCart() {
    this.cartService.cartItems = [];
    this.cartService.totalItems.next([]);
    this.cartService.totalQuantity.next(0);
    this.checkoutForm.reset();
    this.router.navigate(['/shop']);
  }

  handleMonthsAndYears() {
    const creditCardFormGroup = this.checkoutForm.get('payment');
    const currentYear: number = new Date().getFullYear();
    const selectedYear: number = Number(creditCardFormGroup?.value.expiryYear);
    // if the current year equals the selected year, then start with current month
    let startMonth: number;
    if (currentYear === selectedYear) {
      startMonth = new Date().getMonth() + 1;
    } else {
      startMonth = 1;
    }
    this.DateService.getCreditCardMonths(startMonth).subscribe((data) => {
      this.creditCardMonths = data;
    });
  }

  reviewCartDetails() {
    this.cartService.totalQuantity.subscribe(
      (totalQuantity) => (this.totalQuantity = totalQuantity)
    );
    this.cartService.totalItems.subscribe((Item) => (this.cartItem = Item));
    let Total = 0;
    for (let currentCartItem of this.cartItem) {
      Total += currentCartItem.unitPrice * currentCartItem.quantity;
    }
    this.TotalValue = Total;
    this.TotalValue = this.TotalValue;
  }

  // Customer Info
  get firstName(): AbstractControl {
    return this.checkoutForm.get('customer.firstName')!;
  }
  get LastName(): AbstractControl {
    return this.checkoutForm.get('customer.LastName')!;
  }
  get email(): AbstractControl {
    return this.checkoutForm.get('customer.email')!;
  }

  // Shipping Address
  get houseNo(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.houseNo')!;
  }
  get street(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.street')!;
  }
  get city(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.city')!;
  }
  get stateControl(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.state')!;
  }
  get country(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.country')!;
  }
  get zipcode(): AbstractControl {
    return this.checkoutForm.get('shippingAddress.zipcode')!;
  }

  // Payment Info
  get CardPersonName(): AbstractControl {
    return this.checkoutForm.get('payment.CardPersonName')!;
  }
  get cardNumber(): AbstractControl {
    return this.checkoutForm.get('payment.cardNumber')!;
  }
  get expiryMonth(): AbstractControl {
    return this.checkoutForm.get('payment.expiryMonth')!;
  }
  get expiryYear(): AbstractControl {
    return this.checkoutForm.get('payment.expiryYear')!;
  }
  get cvv(): AbstractControl {
    return this.checkoutForm.get('payment.cvv')!;
  }
}
