import { Component, OnInit } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Footer, RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  home: any[] = [];    
  projects: any[] = [];
  about: any;
  contact: any;
  education: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadHomes();     
    this.loadProjects();
    this.loadAbout();
    this.loadEducation();
  }

  loadHomes() {
    this.userService.getHome().subscribe({ 
      next: (res: any) => {
        this.home = res;
      },
      error: (err) => {
        console.error('Error loading home data:', err);
      }
    });
  }

  loadProjects() {
    this.userService.getProjects().subscribe({
      next: (res: any) => (this.projects = res),
      error: (err) => console.error('Error loading projects:', err)
    });
  }

  loadAbout() {
    this.userService.getAbout().subscribe({
      next: (res: any) => (this.about = res),
      error: (err) => console.error('Error loading about:', err)
    });
  }

  loadEducation() {
    this.userService.getEducation().subscribe({
      next: (res: any) => (this.education = res),
      error: (err) => console.error('Error loading education:', err)
    });
  }
}
