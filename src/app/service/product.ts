import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor()
  {
    console.log("product service");
  }
  getProductData()
  {
    return[
      {name:'Mobile',brand:'Apple',price:'1000000'},
      {name:'Laptop',brand:'Dell',price:'100000'},
      {name:'Earbuds',brand:'Sumsung',price:'20000'},
      {name:'Washing Machine',brand:'Usha',price:'80000'},
    ]
  }
  
  
}
