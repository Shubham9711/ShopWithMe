import { Component,inject,OnInit, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet,Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';
import { CartService } from '../service/cart.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterLinkActive,FormsModule,NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
    
  myForm = viewChild<NgForm>('form');
  private route = inject(Router);
  public productAdded:number = 0;
  cartService = inject(CartService) ;
    
    ngOnInit(): void {
      this.cartService.totalQuantity.subscribe(
        (prodsNum:number) => this.productAdded = prodsNum
      );
    }

    onSubmit(form:NgForm){
      this.route.navigate([`shop/search/${form.value.productName}`]);
    }

  }
