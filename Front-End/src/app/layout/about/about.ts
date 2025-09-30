import { Component, OnInit } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [Header, Footer, CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements OnInit {
  about: any[] = [];
  loading: boolean = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadAbout();
  }

  loadAbout() {
    this.userService.getAbout().subscribe({
      next: (res: any) => {
        this.about = res;
        this.loading = false;
      },
      error: err => {
        console.error('Error loading about:', err);
        this.loading = false;
      }
    });
  }
}
