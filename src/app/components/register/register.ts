import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Api } from '../../service/api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  constructor(private http: HttpClient, private router: Router, private apiService: Api) { }

  formData: any = {
    email: '',
    name: '',
    phoneNumber: '',
    password: ''
  }
  message: string | null = null;

  async handleSubmit() {
    if (
      !this.formData.email ||
      !this.formData.name ||
      !this.formData.phoneNumber ||
      !this.formData.password
    ) {
      this.showMessage("All fields are required");
      return;
    }
    try {
      const res: any = await firstValueFrom(
        this.apiService.registerUser(this.formData))

      if (res.status === 200) {
        this.showMessage(res.message);
        this.router.navigate(["/login"]);
      }
    } catch (error: any) {
      console.log(error)
      this.showMessage(error?.error?.message || error?.message || "Unable to register a user " + error);
    }
  }
  showMessage(message: string) {
    this.message = message;
    setTimeout(() => {
      this.message = null
    }, 4000)

  }


}
