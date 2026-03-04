import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatButton } from "@angular/material/button";
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatButton,JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  credentials=signal({
    username: '',
    password: ''
  })

  onSubmit() {
//console.log("form is submitted");

if((this.credentials().username!=''&& this.credentials().password!='')&&(this.credentials().username!=null&& this.credentials().password!=null)){
console.log("we have to submit the for to server");
}else{
  console.log("Fields are empty");
}
}
}
