import { Component } from '@angular/core';
import { Api } from '../../service/api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sell',
  imports: [CommonModule, FormsModule],
  templateUrl: './sell.html',
  styleUrl: './sell.scss'
})
export class Sell {

  constructor(private apiService: Api) { }


  products: any[] = []
  productId: string = ''
  description: string = ''
  quantity: string = ''
  message: string = ''



  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.apiService.getAllProducts().subscribe({
      next: (res: any) => {
        if (res.status === 200) {
          this.products = res.products;
        }
      },
      error: (error) => {
        this.showMessage(
          error?.error?.message ||
          error?.message ||
          'Unable to get Products' + error
        );
      },
    });

  }


  //Handle form submission
  handleSubmit(): void {
    if (!this.productId || !this.quantity) {
      this.showMessage("Please fill all fields")
      return;
    }
    const body = {
      productId: this.productId,
      quantity: parseInt(this.quantity, 10),
      description: this.description
    }

    this.apiService.sellProduct(body).subscribe({
      next: (res: any) => {
        if (res.status === 200) {
          this.showMessage(res.message)
          this.resetForm();
        }
      },
      error: (error) => {
        this.showMessage(
          error?.error?.message ||
          error?.message ||
          'Unable to sell a product' + error
        );
      },
    })

  }

  resetForm(): void {
    this.productId = '';
    this.description = '';
    this.quantity = '';
  }

  showMessage(message: string) {
    this.message = message;
    setTimeout(() => {
      this.message = '';
    }, 4000);
  }
}
