import { Component, OnInit } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from '../user.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [Header, Footer, CommonModule, HttpClientModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']   
})
export class ProjectsUser implements OnInit {
  projects: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.userService.getProjects().subscribe((res: any) => {
      this.projects = res; 
    });
  }
}
