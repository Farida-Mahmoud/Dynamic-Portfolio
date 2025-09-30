import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../admin.services';
import { HttpClient,HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactAdmin implements OnInit {
  messages: any[] = [];
  selectedMessage: any = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages() {
    this.adminService.getMessages().subscribe((res: any) => {
      this.messages = res;
    });
  }

  viewMessage(id: string) {
    this.adminService.getMessageById(id).subscribe((res: any) => {
      this.selectedMessage = res;
    });
  }

  deleteMessage(id: string) {
    if (confirm('Are you sure you want to delete this message?')) {
      this.adminService.deleteMessage(id).subscribe(() => {
        this.loadMessages();
        if (this.selectedMessage && this.selectedMessage._id === id) {
          this.selectedMessage = null; 
        }
      });
    }
  }

  
  clearSelected() {
    this.selectedMessage = null;
  }
}
