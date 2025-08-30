
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Storage, ref as storageRef, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { v4 as uuidv4 } from 'uuid';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule, FormsModule],
  providers: [ApiService],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent {
  certificates: any[] = [];
  certificateForm: FormGroup;
  imageUrl: string = '';
  isUploading: boolean = false;
  editMode: boolean = false;
  imageInputType: 'upload' | 'url' = 'upload';
  private currentId: string | null = null;

  private fb = inject(FormBuilder);
  private storage = inject(Storage);

  constructor(private service: ApiService) {
    this.certificateForm = this.fb.group({
      title: ['', Validators.required],
      organization: ['', Validators.required],
      completionDate: ['', Validators.required],
      validUntil: [''],
      credentialId: [''],
      verificationUrl: ['', Validators.pattern('https?://.+')],
      relevanceNote: ['', Validators.required],
      imageUrl: ['']
    });
  }

  // Watch for changes in the image URL field
  ngOnInit() {
    this.loadCertificates();
    
    // Update preview when imageUrl changes
    this.certificateForm.get('imageUrl')?.valueChanges.subscribe(url => {
      if (this.imageInputType === 'url' && url) {
        this.imageUrl = url;
      }
    });
  }

  private loadCertificates() {
    this.service.getCertificates().subscribe(data => {
      this.certificates = data;
    });
  }

  // Reset image-related fields when switching input type
  onImageInputTypeChange() {
    this.imageUrl = '';
    this.certificateForm.patchValue({ imageUrl: '' });
  }

  async uploadImage(event: any) {
    if (!event.target.files || event.target.files.length === 0) {
      return;
    }

    this.isUploading = true;
    const file = event.target.files[0];
    const filePath = `certificates/${uuidv4()}_${file.name}`;
    const fileRef = storageRef(this.storage, filePath);

    try {
      await uploadBytes(fileRef, file);
      const downloadUrl = await getDownloadURL(fileRef);
      this.imageUrl = downloadUrl;
      this.certificateForm.patchValue({ imageUrl: downloadUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again or provide an image URL instead.');
      this.imageInputType = 'url'; // Switch to URL input on upload failure
    } finally {
      this.isUploading = false;
    }
  }


  async submitCertificate() {
    if (this.certificateForm.invalid) {
      alert('Please fill all required fields');
      return;
    }

    const certificateData = {
      ...this.certificateForm.value,
      imageUrl: this.imageUrl,
      createdAt: new Date()
    };

    try {
      if (this.editMode && this.currentId) {
        await this.service.updateCertificate(this.currentId, certificateData);
        alert('Certificate updated successfully!');
      } else {
        await this.service.addCertificate(certificateData);
        alert('Certificate added successfully!');
      }

      this.resetForm();
      this.loadCertificates();
    } catch (error) {
      console.error('Error saving certificate:', error);
      alert('Error saving certificate. Please try again.');
    }
  }

  editCertificate(certificate: any) {
    this.editMode = true;
    this.currentId = certificate.id;
    this.imageUrl = certificate.imageUrl;
    this.certificateForm.patchValue({
      title: certificate.title,
      organization: certificate.organization,
      completionDate: certificate.completionDate,
      validUntil: certificate.validUntil,
      credentialId: certificate.credentialId,
      verificationUrl: certificate.verificationUrl,
      relevanceNote: certificate.relevanceNote,
      imageUrl: certificate.imageUrl
    });
  }

  async deleteCertificate(id: string) {
    if (!confirm('Are you sure you want to delete this certificate?')) {
      return;
    }

    try {
      await this.service.deleteCertificate(id);
      alert('Certificate deleted successfully!');
      this.loadCertificates();
    } catch (error) {
      console.error('Error deleting certificate:', error);
      alert('Error deleting certificate. Please try again.');
    }
  }

  private resetForm() {
    this.certificateForm.reset();
    this.imageUrl = '';
    this.editMode = false;
    this.currentId = null;
  }
}
