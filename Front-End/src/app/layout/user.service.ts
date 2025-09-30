import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}


// ---------------- HOME ----------------
getHome() {
  return this.http.get<any>(`${this.baseUrl}/home/all`);
}
getHomeById(id: string) {
  return this.http.get<any>(`${this.baseUrl}/home/id/${id}`);
}

  // ---------------- ABOUT ----------------
  getAbout() {
    return this.http.get<any>(`${this.baseUrl}/about/all`);
  }

  // ---------------- EDUCATION ----------------
  getEducation() {
    return this.http.get<any>(`${this.baseUrl}/education/all`);
  }
  getEducationById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/education/${id}`);
  }

  // ---------------- PROJECTS ----------------
  getProjects() {
    return this.http.get<any>(`${this.baseUrl}/projects/all`);
  }
  getProjectById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/projects/${id}`);
  }

  // ---------------- CONTACT ----------------
sendContact(data: any) {
  return this.http.post<any>(`${this.baseUrl}/contact`, data);
}


}




