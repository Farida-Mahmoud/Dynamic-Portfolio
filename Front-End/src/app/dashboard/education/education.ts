import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminService } from '../admin.services';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './education.html',
  styleUrls: ['./education.css']
})
export class EducationAdmin implements OnInit {
  educations: any[] = [];
  newEducation = { degree: '', institution: '', startYear: '', endYear: '', description: '', grade: '' };
  editingEducation: any = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadEducations();
  }

  // Load all education entries from DB
  loadEducations() {
    this.adminService.getEducations().subscribe({
      next: (res: any) => this.educations = res,
      error: err => console.error('Failed to load education', err)
    });
  }

  // Add new education
  addEducation() {
    if (!this.newEducation.degree || !this.newEducation.institution || !this.newEducation.startYear) {
      alert('Degree, Institution, and Start Year are required');
      return;
    }
    this.adminService.addEducation(this.newEducation).subscribe({
      next: () => {
        this.loadEducations();
        this.newEducation = { degree: '', institution: '', startYear: '', endYear: '', description: '', grade: '' };
      },
      error: err => console.error('Failed to add education', err)
    });
  }

  // Prepare education for editing
  startEdit(edu: any) {
    if (!edu._id) {
      console.error('Education item has no _id', edu);
      return;
    }
    this.editingEducation = { ...edu };
  }

  // Confirm update
  updateEducation() {
    if (!this.editingEducation) return;

    if (!this.editingEducation.degree || !this.editingEducation.institution || !this.editingEducation.startYear) {
      alert('Degree, Institution, and Start Year are required');
      return;
    }

    this.adminService.updateEducation(this.editingEducation._id, this.editingEducation)
      .subscribe({
        next: () => {
          this.loadEducations();      
          this.editingEducation = null; // close edit form if i don't want to edit anymore
        },
        error: err => {
          console.error('Failed to update education', err);
          alert('Error updating education. Check console for details.');
        }
      });
  }

  // Cancel edit
  cancelEdit() {
    this.editingEducation = null;
  }

  // Delete education
  deleteEducation(id: string) {
    if (confirm('Are you sure you want to delete this education entry?')) {
      this.adminService.deleteEducation(id).subscribe({
        next: () => this.loadEducations(),
        error: err => console.error('Failed to delete education', err)
      });
    }
  }
}
