import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // ---------------- HOME ----------------
  getHomes() {
    return this.http.get(`${this.baseUrl}/home/all`);
  }

  getHomeById(id: string) {
    return this.http.get(`${this.baseUrl}/home/id/${id}`);
  }

  addHome(data: any) {
    return this.http.post(`${this.baseUrl}/home`, data);
  }

  updateHome(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/home/id/${id}`, data);
  }

  deleteHome(id: string) {
    return this.http.delete(`${this.baseUrl}/home/id/${id}`);
  }

  // ---------------- ABOUT ----------------
  getAbouts() {
    return this.http.get(`${this.baseUrl}/about/all`);
  }

  addAbout(data: any) {
    return this.http.post(`${this.baseUrl}/about`, data);
  }

  updateAbout(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/about/${id}`, data);
  }

  deleteAbout(id: string) {
    return this.http.delete(`${this.baseUrl}/about/${id}`);
  }

  // ---------------- EDUCATION ----------------
  getEducations() {
    return this.http.get(`${this.baseUrl}/education/all`);
  }

  getEducationById(id: string) {
    return this.http.get(`${this.baseUrl}/education/id/${id}`);
  }

  addEducation(data: any) {
    return this.http.post(`${this.baseUrl}/education`, data);
  }

  updateEducation(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/education/${id}`, data);
  }

  deleteEducation(id: string) {
    return this.http.delete(`${this.baseUrl}/education/${id}`);
  }

  // ---------------- PROJECTS ----------------
// ---------------- PROJECTS ----------------
// ---------------- PROJECTS ----------------
getProjects() {
  return this.http.get(`${this.baseUrl}/projects/all`);
}

getProjectById(id: string) {
  return this.http.get(`${this.baseUrl}/projects/${id}`);
}

addProject(data: any) {
  return this.http.post(`${this.baseUrl}/projects`, data);
}

updateProject(id: string, data: any) {
  return this.http.put(`${this.baseUrl}/projects/${id}`, data);   
}

deleteProject(id: string) {
  return this.http.delete(`${this.baseUrl}/projects/${id}`);      
}


  // ---------------- CONTACT ----------------
// ---------------- CONTACT ----------------
getMessages() {
  return this.http.get(`${this.baseUrl}/contact/all`);
}

getMessageById(id: string) {
  return this.http.get(`${this.baseUrl}/contact/${id}`);
}

deleteMessage(id: string) {
  return this.http.delete(`${this.baseUrl}/contact/${id}`);
}

}
