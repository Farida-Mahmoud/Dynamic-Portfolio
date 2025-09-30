import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminService } from '../admin.services';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutAdmin implements OnInit {
  abouts: any[] = [];
  newAbout = { title: '', description: '' };
  editingAbout: any = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadAbouts(); 
  }

  loadAbouts() {
    this.adminService.getAbouts().subscribe({
      next: (res: any) => this.abouts = res,
      error: err => console.error('Failed to load abouts', err)
    });
  }

  // Add new about
  addAbout() {
    if (!this.newAbout.title || !this.newAbout.description) {
      alert('Title and Description are required');
      return;
    }

    this.adminService.addAbout(this.newAbout).subscribe({
      next: () => {
        this.newAbout = { title: '', description: '' };
        this.loadAbouts(); 
      },
      error: err => console.error('Failed to add about', err)
    });
  }

  // Start editing about
  startEdit(about: any) {
    this.editingAbout = { ...about };
  }

  // Confirm update
  updateAbout() {
    if (!this.editingAbout.title || !this.editingAbout.description) return;

    this.adminService.updateAbout(this.editingAbout._id, this.editingAbout).subscribe({
      next: () => {
        this.editingAbout = null;
        this.loadAbouts(); // refresh after update
      },
      error: err => console.error('Failed to update about', err)
    });
  }

  cancelEdit() {
    this.editingAbout = null;
  }

  // Delete about
  deleteAbout(id: string) {
    if (!confirm('Are you sure you want to delete this entry?')) return;

    this.adminService.deleteAbout(id).subscribe({
      next: () => this.loadAbouts(), // refresh after delete
      error: err => console.error('Failed to delete about', err)
    });
  }
}
