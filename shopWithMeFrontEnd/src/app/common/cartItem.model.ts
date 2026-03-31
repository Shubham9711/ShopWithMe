import { product } from "./product.model";

 export class CartItem { 
    id: number; 
    name: string; 
    imageUrl: string; 
    unitPrice: number; 
    quantity: number; 
    description:string;
    constructor(prod: product) { 
        this.id = prod.id; 
        this.name = prod.name; 
        this.imageUrl = prod.imgURL; 
        this.description = prod.description;
        this.unitPrice = prod.unitPrice; 
        this.quantity = 1; 
    } 
}