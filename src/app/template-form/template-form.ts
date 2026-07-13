import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Home } from "../home/home";
import { Box } from "../box/box";
type FormData = {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}
@Component({
  selector: 'app-template-form',
  imports: [FormsModule, Home, Box],
  templateUrl: './template-form.html',
  styleUrl: './template-form.scss',
})
export class TemplateForm {

  registrationForm: FormData = {
    fullname:'',
    email:'',
    password:'',
    confirmPassword:'',
  }

  submitForm() {
    console.log('Form submitted:', this.registrationForm);
  }
}
