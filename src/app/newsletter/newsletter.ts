import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css'
})
export class Newsletter {

  email = '';

  subscribe() {

    if (this.email === '') {

      alert('Please enter your email.');

      return;

    }

    alert('Thank you for subscribing!');

    this.email = '';

  }

}