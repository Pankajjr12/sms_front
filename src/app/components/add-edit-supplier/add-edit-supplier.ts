import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Api } from '../../service/api';

@Component({
  selector: 'app-add-edit-supplier',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-edit-supplier.html',
  styleUrl: './add-edit-supplier.scss'
})
export class AddEditSupplier implements OnInit {
  constructor(private apiService: Api, private router: Router) { }


  message: string = ''
  isEditing: boolean = false
  supplierId: string | null = null

  formData: any = {
    name: '',
    address: ''
  }

  ngOnInit(): void {
    this.supplierId = this.router.url.split('/')[2];
    if (this.supplierId) {
      this.isEditing = true
      this.fetchSupplier()
    }
  }
  fetchSupplier() {
    this.apiService.getAllSupplierById(this.supplierId!).subscribe({
      next: (res: any) => {
        if (res.status === 200) {
          this.formData = {
            name: res.supplier.name,
            address: res.supplier.address
          }
        }

      },
      error: (error) => {
        this.showMessage(error?.error?.message || error?.message || "Unable to get suppliers" + error)
      }
    })
  }

  handleSubmit() {
    if (!this.formData.name || !this.formData.address) {
      this.showMessage("All fields are necessary")
      return;
    }

    const supplierData = {
      name: this.formData.name,
      address: this.formData.address
    }

    if (this.isEditing) {
      this.apiService.updateSupplier(this.supplierId!, supplierData).subscribe({
        next: (res: any) => {
          if (res.status === 200) {
            this.showMessage("Supplier updated successfully")
            this.router.navigate(['/supplier'])
          }
        },
        error: (error) => {
          this.showMessage(error?.error?.message || error?.message || "Unable to edit supplier" + error)
        }
      })
    }
    else {
      this.apiService.addSupplier(supplierData).subscribe({
        next: (res: any) => {
          if (res.status === 200) {
            this.showMessage("Supplier added successfully")
            this.router.navigate(['/supplier'])
          }
        },
        error: (error) => {
          this.showMessage(error?.error?.message || error?.message || "Unable to add supplier" + error)
        }
      })
    }
  }


  showMessage(message: string) {
    this.message = message;
    setTimeout(() => {
      this.message = ''
    }, 4000)

  }

}
