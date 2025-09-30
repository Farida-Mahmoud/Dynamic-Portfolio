import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../admin.services';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsAdmin implements OnInit {
  projects: any[] = [];
  newProject = { title: '', description: '', repo: '', live_Demo: '' };
  editingProject: any = null;   
  showAddForm: boolean = false;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  // Load all projects
  loadProjects() {
    this.adminService.getProjects().subscribe((res: any) => {
      this.projects = res;
    });
  }

  // Add new project
  addProject() {
    if (!this.newProject.title || !this.newProject.description || !this.newProject.repo) {
      alert('Title, Description, and Repo are required');
      return;
    }

    this.adminService.addProject(this.newProject).subscribe(() => {
      this.loadProjects();
      this.newProject = { title: '', description: '', repo: '', live_Demo: '' };
      this.showAddForm = false; // close form after adding
    });
  }

  // Start editing
  startEdit(project: any) {
    this.editingProject = { ...project }; // clone so we don’t modify directly
  }

  // Cancel editing
  cancelEdit() {
    this.editingProject = null;
  }

  // Update project
  updateProject() {
    if (!this.editingProject._id) return;

    this.adminService.updateProject(this.editingProject._id, this.editingProject).subscribe(() => {
      this.loadProjects();
      this.editingProject = null;
    });
  }

  // Delete project
  deleteProject(id: string) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.adminService.deleteProject(id).subscribe(() => {
        this.loadProjects();
      });
    }
  }
}
