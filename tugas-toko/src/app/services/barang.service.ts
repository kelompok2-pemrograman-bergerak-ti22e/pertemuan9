import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Menentukan struktur data barang agar sama dengan backend.
export interface Barang {
  id?: number;
  nama_barang: string;
  harga: number;
}

// Menjadikan class ini sebagai service global. 
@Injectable({
  providedIn: 'root'
})
export class BarangService {
  // Menentukan alamat backend Express.
  private apiUrl = 'http://localhost:3000/api/barang';

  // Memasukkan HttpClient agar bisa melakukan: GET request POST request
  constructor(private http: HttpClient) {
    console.log('📦 BarangService siap digunakan');
  }

  // Mengambil semua data barang dari backend.
  getBarang(): Observable<Barang[]> {
    console.log('📤 GET ke:', this.apiUrl);
    return this.http.get<Barang[]>(this.apiUrl);
  }

  // Mengirim data barang baru ke server.
  tambahBarang(data: Barang): Observable<any> {
    console.log('📤 POST ke:', this.apiUrl, 'Data:', data);
    return this.http.post<any>(this.apiUrl, data);
  }
}