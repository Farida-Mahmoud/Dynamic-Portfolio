import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminService } from '../admin.services';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeAdmin implements OnInit {
  homes: any[] = [];

  newHome = {
    name: '',
    title: '',
    description: '',
    image: '',
    links: {
      github: '',
      linkedin: '',
      cv: ''
    }
  };

  editingHome: any = null;
  showAddForm: boolean = false;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadHomes();
  }

  /** Load all home sections */
  loadHomes() {
    this.adminService.getHomes().subscribe({
      next: (res: any) => {
        this.homes = res;
      },
      error: (err) => console.error('Failed to load homes', err)
    });
  }

  /** Add new home section */
  addHome() {
    if (!this.newHome.name || !this.newHome.description) {
      alert('Name and Description are required');
      return;
    }

    this.adminService.addHome(this.newHome).subscribe({
      next: () => {
        this.loadHomes();
        this.newHome = {
          name: '',
          title: '',
          description: '',
          image: '',
          links: {
            github: '',
            linkedin: '',
            cv: ''
          }
        };
        this.showAddForm = false;
      },
      error: (err) => {
        console.error('Add failed', err);
        alert('Failed to add home section.');
      }
    });
  }

  /** Start editing a section */
  startEdit(home: any) {
    this.editingHome = { ...home };
  }

  /** Update existing section */
  updateHome() {
    this.adminService.updateHome(this.editingHome._id, this.editingHome).subscribe({
      next: () => {
        this.loadHomes();
        this.editingHome = null;
      },
      error: (err) => {
        console.error('Update failed', err);
        alert('Failed to update section.');
      }
    });
  }

  /** Cancel edit */
  cancelEdit() {
    this.editingHome = null;
  }

  /** Delete a section */
  deleteHome(id: string) {
    if (!confirm('Are you sure you want to delete this home section?')) return;

    this.adminService.deleteHome(id).subscribe({
      next: () => this.loadHomes(),
      error: (err) => {
        console.error('Delete failed', err);
        alert('Failed to delete section.');
      }
    });
  }
}
