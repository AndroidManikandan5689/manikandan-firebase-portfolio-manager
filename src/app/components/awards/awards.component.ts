import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

export interface Award {
  id?: string;
  title: string;
  companyName: string;
  awardDate: string;
  description: string;
  imageUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Component({
  selector: 'app-awards',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  providers: [ApiService],
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent implements OnInit {
  awards: Award[] = [];
  awardForm: FormGroup;
  imageUrl: string = '';
  editMode: boolean = false;
  private currentId: string | null = null;

  constructor(
    private service: ApiService,
    private fb: FormBuilder
  ) {
    this.awardForm = this.fb.group({
      title: ['', Validators.required],
      companyName: ['', Validators.required],
      awardDate: ['', Validators.required],
      description: ['', Validators.required],
      imageUrl: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadAwards();
  }

  private loadAwards(): void {
    this.service.getAwards().subscribe((data: Award[]) => {
      this.awards = data;
    });
  }

  async submitAward(): Promise<void> {
    if (this.awardForm.invalid) {
      alert('Please fill all required fields and provide a valid image URL');
      return;
    }

    const awardData: Award = {
      ...this.awardForm.value,
      createdAt: new Date()
    };

    try {
      if (this.editMode && this.currentId) {
        await this.service.updateAward(this.currentId, awardData);
        alert('Award updated successfully!');
      } else {
        await this.service.addAward(awardData);
        alert('Award added successfully!');
      }

      this.resetForm();
      this.loadAwards();
    } catch (error) {
      console.error('Error saving award:', error);
      alert('Error saving award. Please try again.');
    }
  }

  editAward(award: Award): void {
    this.editMode = true;
    this.currentId = award.id || null;
    this.awardForm.patchValue({
      title: award.title,
      companyName: award.companyName,
      awardDate: award.awardDate,
      description: award.description,
      imageUrl: award.imageUrl
    });
  }

  async deleteAward(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this award?')) {
      return;
    }

    try {
      await this.service.deleteAward(id);
      alert('Award deleted successfully!');
      this.loadAwards();
    } catch (error) {
      console.error('Error deleting award:', error);
      alert('Error deleting award. Please try again.');
    }
  }

  private resetForm(): void {
    this.awardForm.reset();
    this.editMode = false;
    this.currentId = null;
  }
}
