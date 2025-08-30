import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

import { Storage, listAll, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Data } from '@angular/router';
import { from, map, Observable } from 'rxjs';
import { Database, ref as dbRef, child, set, get, push } from '@angular/fire/database';

import { Firestore, collection, collectionData, addDoc, updateDoc, deleteDoc, doc, query, orderBy, getDoc } from '@angular/fire/firestore';
import { Award } from '../components/awards/awards.component';


export interface Project {
  id?: string;
  Appstore: string;
  Description: string;
  Features: string[];
  Github: string;
  Img: string;
  Link: string;
  Playstore: string;
  TechStack: string[];
}

export interface Certificate {
  id?: string;
  title: string;
  description: string;
  issueDate: string;
  imageUrl: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // ✅ Inject Firebase Database
  constructor(private db: Database, private storage: Storage, private firestore: Firestore) { }

  async addEvent(eventData: any) {
    await push(dbRef(this.db, 'events'), eventData);
  }

  getTemples(): Observable<any[]> {
    const templesRef = dbRef(this.db, 'projects');
    return from(get(templesRef)).pipe(
      map(snapshot => {
        const temples = snapshot.val();
        return temples ? Object.values(temples) : [];
      })
    );
  }


  async getAllImages() {
    const storageRef = ref(this.storage, 'temples/'); // Adjust folder path
    const result = await listAll(storageRef);

    return Promise.all(
      result.items.map(async (item) => {
        const url = await getDownloadURL(item);
        return { name: item.name, url };
      })
    );
  }

  async getTempleImageMapping(templeName: string) {
    const snapshot = await get(child(dbRef(this.db), `temples/${templeName}`));
    return snapshot.exists() ? snapshot.val() : null;
  }


  async uploadImage(event: any): Promise<string> {
    const file = event.target.files[0];
    const filePath = `events/${uuidv4()}`;
    const fileRef = ref(this.storage, filePath);

    try {
      await uploadBytes(fileRef, file);
      return await getDownloadURL(fileRef);
    } catch (error: any) {
      console.error("Error uploading image:", error);
      return error.message;
    }
  }


  getEvents(): Observable<any[]> {
    const templesRef = dbRef(this.db, 'events');
    return from(get(templesRef)).pipe(
      map(snapshot => {
        const temples = snapshot.val();
        return temples ? Object.values(temples) : [];
      })
    );
  }



  async addSpiritual(eventData: any) {
    await push(dbRef(this.db, 'spiritual'), eventData);
  }


  getProjectsFromRealDatabase(): Observable<any[]> {
    const templesRef = dbRef(this.db, 'projects');
    return from(get(templesRef)).pipe(
      map(snapshot => {
        const temples = snapshot.val();
        return temples ? Object.values(temples) : [];
      })
    );
  }


  // ✅ getProjects
  getProjects(): Observable<Project[]> {
    const projectsRef = collection(this.firestore, 'projects'); // CollectionReference
    return collectionData(projectsRef, { idField: 'id' }) as Observable<Project[]>;
  }

  // ✅ addProject
  addProject(project: Project) {
    const projectsRef = collection(this.firestore, 'projects');
    return addDoc(projectsRef, project);
  }

  // ✅ updateProject
  updateProject(id: string, project: Partial<Project>) {
    const projectDoc = doc(this.firestore, `projects/${id}`);
    return updateDoc(projectDoc, project);
  }

  // ✅ deleteProject
  deleteProject(id: string) {
    const projectDoc = doc(this.firestore, `projects/${id}`);
    return deleteDoc(projectDoc);
  }

  // Certificate Methods
  getCertificates(): Observable<Certificate[]> {
    const certificatesRef = collection(this.firestore, 'certificates');
    return collectionData(certificatesRef, { idField: 'id' }) as Observable<Certificate[]>;
  }

  addCertificate(certificate: Certificate) {
    const certificatesRef = collection(this.firestore, 'certificates');
    return addDoc(certificatesRef, certificate);
  }

  updateCertificate(id: string, certificate: Partial<Certificate>) {
    const certificateDoc = doc(this.firestore, `certificates/${id}`);
    return updateDoc(certificateDoc, certificate);
  }

  deleteCertificate(id: string) {
    const certificateDoc = doc(this.firestore, `certificates/${id}`);
    return deleteDoc(certificateDoc);
  }

  // Award Methods
  getAwards(): Observable<Award[]> {
    const awardsRef = collection(this.firestore, 'awards');
    const sortedQuery = query(awardsRef, orderBy('awardDate', 'desc'));
    return collectionData(sortedQuery, { idField: 'id' }) as Observable<Award[]>;
  }

  async getAwardById(id: string): Promise<Award | null> {
    const awardDoc = doc(this.firestore, `awards/${id}`);
    const docSnap = await getDoc(awardDoc);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Award;
    }
    return null;
  }

  addAward(award: Omit<Award, 'id'>): Promise<any> {
    const awardsRef = collection(this.firestore, 'awards');
    const awardToAdd = {
      ...award,
      createdAt: new Date()
    };
    return addDoc(awardsRef, awardToAdd);
  }

  updateAward(id: string, award: Partial<Award>): Promise<void> {
    const awardDoc = doc(this.firestore, `awards/${id}`);
    const updatedAward = {
      ...award,
      updatedAt: new Date()
    };
    return updateDoc(awardDoc, updatedAward);
  }

  deleteAward(id: string): Promise<void> {
    const awardDoc = doc(this.firestore, `awards/${id}`);
    return deleteDoc(awardDoc);
  }
}
