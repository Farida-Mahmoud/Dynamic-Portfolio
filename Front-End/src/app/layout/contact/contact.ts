import { Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [Header, Footer, CommonModule, HttpClientModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  newMessage = { name: '', email: '', subject: '', message: '' }; 

  constructor(private userService: UserService) {}

  sendMessage() {
    if (!this.newMessage.name || !this.newMessage.email || !this.newMessage.subject || !this.newMessage.message) {
      alert('All fields are required');
      return;
    }

    this.userService.sendContact(this.newMessage).subscribe({
      next: () => {
        alert('Message sent successfully!');
        this.newMessage = { name: '', email: '', subject: '', message: '' }; 
      },
      error: (err) => {
        console.error('Error sending message:', err);
      }
    });
  }
}
