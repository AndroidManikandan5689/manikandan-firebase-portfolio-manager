import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Database, getDatabase, ref, push, get } from '@angular/fire/database';
import { Storage, getStorage, ref as storageRef, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { v4 as uuidv4 } from 'uuid';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-projects',
  imports: [RouterModule, CommonModule, ReactiveFormsModule],
  providers: [ApiService],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  standalone: true
})
export class ProjectsComponent {
  projects: any[] = [];
  projectForm: FormGroup;
  editMode: boolean = false;
  private currentId: string | null = null;

  private fb = inject(FormBuilder);
  private db = inject(Database);
  private storage = inject(Storage);

  constructor(private service: ApiService) {
    this.projectForm = this.fb.group({
      Title: ['', Validators.required],
      Description: ['', Validators.required],
      Img: [''],
      Link: [''],
      Appstore: [''],
      Playstore: [''],
      Github: [''],
      Features: [''],
      TechStack: ['']
    });
  }

  ngOnInit() {


    this.getProjects();

  }

  getProjects() {
    this.service.getProjects().subscribe((data) => {
      this.projects = data;
      console.log(this.projects);
    });
  }

  async onSubmit() {
    if (this.projectForm.invalid) {
      alert("Please fill all required fields.");
      return;
    }

    const formValue = this.projectForm.value;
    
    // Convert comma-separated strings to arrays
    const project = {
      ...formValue,
      Features: formValue.Features ? formValue.Features.split(',').map((f: string) => f.trim()) : [],
      TechStack: formValue.TechStack ? formValue.TechStack.split(',').map((t: string) => t.trim()) : []
    };

    try {
      if (this.editMode && this.currentId) {
        await this.service.updateProject(this.currentId, project);
        alert("Project updated successfully!");
      } else {
        await this.service.addProject(project);
        alert("Project added successfully!");
      }
      
      this.projectForm.reset();
      this.editMode = false;
      this.currentId = null;
      this.getProjects();
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Error saving project. Please try again.");
    }
  }

  editProject(project: any) {
    this.editMode = true;
    this.currentId = project.id;
    
    // Convert arrays back to comma-separated strings
    const formData = {
      ...project,
      Features: project.Features ? project.Features.join(', ') : '',
      TechStack: project.TechStack ? project.TechStack.join(', ') : ''
    };
    
    this.projectForm.patchValue(formData);
  }

  async deleteProject(id: string) {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        await this.service.deleteProject(id);
        alert("Project deleted successfully!");
        this.getProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
        alert("Error deleting project. Please try again.");
      }
    }
  }
}
