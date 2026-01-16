import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactFormData {
  name: string;
  phone: string;
  email?: string;
  productType: string;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private formspreeUrl = 'https://formspree.io/f/YOUR_FORM_ID';

  constructor(private http: HttpClient) {}

  submitForm(data: ContactFormData): Observable<any> {
    const headers = new HttpHeaders({
      'Accept': 'application/json'
    });

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('phone', data.phone);
    if (data.email) formData.append('email', data.email);
    formData.append('product-type', data.productType);
    if (data.message) formData.append('message', data.message);
    formData.append('_subject', 'Yeni Müraciət - Star Electronics');
    formData.append('_language', 'az');
    formData.append('_format', 'plain');

    return this.http.post(this.formspreeUrl, formData, { headers });
  }
}

