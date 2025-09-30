import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectsUser } from './projects';

describe('Projects', () => {
  let component: ProjectsUser;
  let fixture: ComponentFixture<ProjectsUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectsUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
