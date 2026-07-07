import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private packages = [
    {
      id: 1,
      packageName: 'Spiritual Ladakh Expedition',
      location: 'Ladakh, India',
      duration: '7 Days',
      price: 45000,
      image: 'images/package1.jpg',
      description: 'Loved by our readers, crafted by our experts.'
    },
    {
      id: 2,
      packageName: 'Kerala Backwater Bliss',
      location: 'Alleppey, India',
      duration: '5 Days',
      price: 28500,
      image: 'images/package2.jpg',
      description: 'Loved by our readers, crafted by our experts.'
    },
    {
      id: 3,
      packageName: 'Ancient Egypt Odyssey',
      location: 'Cairo, Egypt',
      duration: '10 Days',
      price: 125000,
      image: 'images/package3.jpg',
      description: 'Loved by our readers, crafted by our experts.'
    }
  ];

  getPackages() {
    return this.packages;
  }
}