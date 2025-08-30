import { bootstrapApplication } from '@angular/platform-browser';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideDatabase, getDatabase } from '@angular/fire/database';
import { provideStorage, getStorage } from '@angular/fire/storage';
import { AppComponent } from './app/app.component';// ✅ Ensure correct import
import { environment } from './app/environments/environment';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';


import { provideRouter, withComponentInputBinding } from '@angular/router'; // Ensure routing is provided
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideFirebaseApp(() => initializeApp(environment.firebase)), // ✅ Ensure key matches
    provideDatabase(() => getDatabase()),
    provideStorage(() => getStorage()),
    provideRouter(routes, withComponentInputBinding()),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => getFirestore())
  ],
}).catch(err => console.error(err));
