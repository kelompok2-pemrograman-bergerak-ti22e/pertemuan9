import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem,
  IonLabel, 
  IonButton, 
  IonInput, 
  IonCard, 
  IonCardContent,
  IonSpinner,
  IonIcon,     // ✅ TAMBAHKAN INI (untuk ion-icon)
  IonBadge     // ✅ TAMBAHKAN INI (untuk ion-badge)
} from '@ionic/angular/standalone';

// Menghubungkan halaman dengan backend API get post barang
import { BarangService, Barang } from '../services/barang.service'; 

//  untuk register icon
import { addIcons } from 'ionicons';
import { cart, alertCircle } from 'ionicons/icons'; // Icon yang digunakan

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem,
    IonLabel, 
    IonButton, 
    IonInput, 
    IonCard, 
    IonCardContent,
    IonSpinner,
    IonIcon,     // ✅ TAMBAHKAN JUGA DI SINI
    IonBadge,    // ✅ TAMBAHKAN JUGA DI SINI
    CommonModule,
    FormsModule
  ],
})
export class HomePage implements OnInit {
//Menampung data dari backend → ditampilkan di list
  daftarBarang: Barang[] = []; 
  namaBarangBaru: string = '';
  hargaBarangBaru: number | null = null;
  isLoading: boolean = false;
  errorMessage: string | null = null; 

  constructor(private barangService: BarangService) {
    console.log('🏠 HomePage dibuat');
    // DAFTARKAN ICON YANG DIGUNAKAN
    addIcons({ cart, alertCircle });
  }

  // Saat halaman dibuka: langsung panggil API GET ambil daftar barang
  ngOnInit() {
    this.ambilDataBarang();
  }

  ambilDataBarang() {
    this.isLoading = true;
    this.errorMessage = null;
    
    //Mengambil data dari server API  
    this.barangService.getBarang().subscribe({
      // Data dari server → simpan ke array → tampil di UI
      next: (data: Barang[]) => {
        console.log('✅ Data diterima:', data);
        this.daftarBarang = data;
        this.isLoading = false;
      },
      //Jika server error → tampilkan pesan
      error: (err: any) => {
        console.error('❌ Error:', err);
        this.errorMessage = 'Gagal mengambil data dari server';
        this.isLoading = false;
      }
    });
  }

  kirimDataBarang() {
    // Cegah: nama kosong harga nol / negatif
    if (!this.namaBarangBaru.trim()) {
      alert('Nama barang harus diisi!');
      return;
    }
    
    if (!this.hargaBarangBaru || this.hargaBarangBaru <= 0) {
      alert('Harga harus diisi dengan angka positif!');
      return;
    }
// Format disamakan dengan struktur backend.
    const dataBaru: Barang = {
      nama_barang: this.namaBarangBaru,
      harga: this.hargaBarangBaru
    };

    this.isLoading = true;
    
    this.barangService.tambahBarang(dataBaru).subscribe({
      next: (response: any) => {
        console.log('✅ Server response:', response);
        // POST sukses → refresh GET → list update  
        alert('Barang berhasil ditambahkan!');
        this.namaBarangBaru = '';
        this.hargaBarangBaru = null;
        this.ambilDataBarang();
      },
      error: (err: any) => {
        console.error('❌ Error kirim:', err);
        alert('Gagal kirim data. Cek koneksi ke server.');
        this.isLoading = false;
      }
    });
  }
}