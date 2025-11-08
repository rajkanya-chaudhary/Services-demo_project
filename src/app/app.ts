import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './service/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('service-demp-project');
  producatData:{
    name: string;
    brand: string;
    price: string;
}[] | undefined;
  constructor(private productService:Product)
  {

  }
  getProductData()
  {
    this.producatData=this.productService.getProductData()
    console.log(this.producatData);
  }
}
