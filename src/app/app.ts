import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true, // Yeh latest Angular ke liye compulsory hai
  imports: [CommonModule, FormsModule], // Isse ngModel aur *ngFor ka error 100% chala jayega
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  // Core dynamic arrays initialized directly for stability
  public allBlogs = [
    { title: "The Silent Valleys", category: "Destinations", description: "Beautiful hidden places.", image: "images/blog1.jpg", views: 120 },
    { title: "Cherry Blossom", category: "Destinations", description: "Travel during spring.", image: "images/blog2.jpg", views: 310 },
    { title: "Hidden Delhi", category: "Food & Drink", description: "Explore old streets.", image: "images/blog3.jpg", views: 90 },
    { title: "Luxury Camping", category: "Guides", description: "Luxury experience.", image: "images/blog4.jpg", views: 150 },
    { title: "Sustainable Travel", category: "Guides", description: "Travel responsibly.", image: "images/blog5.jpg", views: 75 },
    { title: "Temple Architecture", category: "Culture & Art", description: "Explore ancient India.", image: "images/blog6.jpg", views: 250 }
  ];

  public packages = [
    { packageName: "Spiritual Ladakh Expedition", price: 45000, image: "images/package1.jpg" },
    { packageName: "Kerala Backwater Bliss", price: 28500, image: "images/package2.jpg" },
    { packageName: "Ancient Egypt Odyssey", price: 125000, image: "images/package3.jpg" }
  ];

  // Structural arrays for filtering and slicing datasets
  public filteredBlogs: any[] = [];
  public displayedBlogs: any[] = [];
  
  // Real-time two-way bindings matching app.html hooks
  public searchText: string = '';
  public selectedCategory: string = 'All Stories';
  public selectedSort: string = 'latest';
  public visibleCount: number = 4;
  public newsletterEmail: string = '';

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.allBlogs];

    // 1. Category Sorting Matrix
    if (this.selectedCategory !== 'All Stories') {
      result = result.filter((blog: any) => blog.category === this.selectedCategory);
    }

    // 2. Real-time Search Processing Engine
    if (this.searchText.trim()) {
      result = result.filter((blog: any) => 
        blog.title.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    // 3. Timeline Ordering Logic
    if (this.selectedSort === 'latest') {
      result.sort((a: any, b: any) => b.title.localeCompare(a.title));
    } else if (this.selectedSort === 'popular') {
      result.sort((a: any, b: any) => b.views - a.views);
    }

    this.filteredBlogs = result;
    this.updateDisplayedBlogs();
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.visibleCount = 4;
    this.applyFilters();
  }

  loadMore(): void {
    this.visibleCount += 2;
    this.updateDisplayedBlogs();
  }

  updateDisplayedBlogs(): void {
    this.displayedBlogs = this.filteredBlogs.slice(0, this.visibleCount);
  }

  onSubscribe(): void {
    if (!this.newsletterEmail) {
      alert('Email field is required!');
      return;
    }
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!pattern.test(this.newsletterEmail)) {
      alert('Please enter a valid email address!');
      return;
    }
    alert('Thank you for subscribing to our Weekly Wanderer newsletter!');
    this.newsletterEmail = '';
  }
}