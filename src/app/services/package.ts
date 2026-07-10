// src/app/services/package-data.service.ts

export interface Package {
  id: number;
  name: string;
  location: string;
  duration: string;
  price: string;
  image: string;
}

export class PackageService {
  private packages: Package[] = [
    {
      id: 1,
      name: "Spiritual Ladakh Expedition",
      location: "Ladakh, India",
      duration: "7 Days",
      price: "₹45,000",
      image: "assets/ladakh.jpg"
    },
    {
      id: 2,
      name: "Kerala Backwater Bliss",
      location: "Alleppey, India",
      duration: "4 Days",
      price: "₹28,500",
      image: "assets/kerala.jpg"
    },
    {
      id: 3,
      name: "Ancient Egypt Odyssey",
      location: "Cairo, Egypt",
      duration: "10 Days",
      price: "₹1,25,000",
      image: "assets/egypt.jpg"
    }
  ];

  getPackages() {
    return this.packages;
  }
}