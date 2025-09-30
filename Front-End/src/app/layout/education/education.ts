import { Component, OnInit, OnDestroy } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { Subscription, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [Header, Footer, CommonModule],
  templateUrl: './education.html',
  styleUrls: ['./education.css']
})
export class Education implements OnInit, OnDestroy {
  educationList: any[] = [];
  loading: boolean = true;
  private subscription!: Subscription;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.subscription = timer(0, 5000)
      .pipe(switchMap(() => this.userService.getEducation()))
      .subscribe({
        next: (res: any) => {
          this.educationList = res;
          this.loading = false;
        },
        error: err => {
          console.error('Error loading education:', err);
          this.loading = false;
        }
      });
  }

  ngOnDestroy(): void {
    if (this.subscription) this.subscription.unsubscribe();
  }
}
