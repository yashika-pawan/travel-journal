import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Sidebar } from './sidebar/sidebar';
import { BlogCard } from './blog-card/blog-card';
import { PackageCard } from './package-card/package-card';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Header,
    Hero,
    Sidebar,
    BlogCard,
    PackageCard,
    Footer
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  allBlogs = [

    {
      title: "The Silent Valleys of Leh: A Photographer's Dawn",
      category: "Destinations",
      description: "Photography in the light of the Himalayas; a spiritual experience that tells stories of peace and adventure.",
      author: "Ajay Mehta",
      date: "Oct 14, 2024",
      readTime: "5 Min Read",
      image: "images/blog1.jpg",
      views: 250
    },

    {
      title: "Japan's Cherry Blossom: Beyond Tourist Trails",
      category: "Culture & Art",
      description: "Discover peaceful Sakura locations far away from the crowded tourist attractions.",
      author: "Rahul Jaiswal",
      date: "Oct 12, 2024",
      readTime: "6 Min Read",
      image: "images/blog2.jpg",
      views: 520
    },

    {
      title: "Hidden Culinary Gems of Old Delhi",
      category: "Food & Drink",
      description: "Taste authentic dishes hidden inside the narrow streets of Chandni Chowk.",
      author: "Riya Khanna",
      date: "Oct 10, 2024",
      readTime: "4 Min Read",
      image: "images/blog3.jpg",
      views: 180
    },

    {
      title: "Luxury Glamping Under Desert Stars",
      category: "Guides",
      description: "Experience luxury camping with breathtaking night skies in Rajasthan.",
      author: "Amit Kapoor",
      date: "Oct 08, 2024",
      readTime: "7 Min Read",
      image: "images/blog4.jpg",
      views: 430
    },

    {
      title: "Packing Smart for Himalayan Adventures",
      category: "Destinations",
      description: "Essential checklist for trekking safely through the Himalayas.",
      author: "Shanti Devi",
      date: "Oct 05, 2024",
      readTime: "3 Min Read",
      image: "images/blog5.jpg",
      views: 390
    },

    {
      title: "The Architecture of South Indian Temples",
      category: "Culture & Art",
      description: "Explore timeless Dravidian architecture and sacred temple traditions.",
      author: "Naveen MK",
      date: "Oct 02, 2024",
      readTime: "8 Min Read",
      image: "images/blog6.jpg",
      views: 610
    }

  ];

  packages = [

    {
      title: "Spiritual Ladakh Expedition",
      location: "Leh, Ladakh",
      duration: "7 Days / 6 Nights",
      price: "45,000",
      image: "images/package1.jpg"
    },

    {
      title: "Kerala Backwater Bliss",
      location: "Alleppey, Kerala",
      duration: "5 Days / 4 Nights",
      price: "28,500",
      image: "images/package2.jpg"
    },

    {
      title: "Ancient Egypt Odyssey",
      location: "Cairo, Egypt",
      duration: "10 Days / 9 Nights",
      price: "1,25,000",
      image: "images/package3.jpg"
    }

  ];
    filteredBlogs: any[] = [];
  displayedBlogs: any[] = [];

  searchText = '';
  selectedCategory = 'All Stories';
  selectedSort = 'latest';
  visibleCount = 6;

  newsletterEmail = '';

  ngOnInit(): void {

    this.applyFilters();

  }

  applyFilters() {

    let result = [...this.allBlogs];

    // Category Filter
    if (this.selectedCategory !== 'All Stories') {

      result = result.filter(

        blog => blog.category === this.selectedCategory

      );

    }

    // Search Filter
    if (this.searchText.trim()) {

      const search = this.searchText.toLowerCase();

      result = result.filter(blog =>

        blog.title.toLowerCase().includes(search) ||

        blog.description.toLowerCase().includes(search) ||

        blog.author.toLowerCase().includes(search)

      );

    }

    // Popular Sort
    if (this.selectedSort === 'popular') {

      result.sort((a, b) => b.views - a.views);

    }

    this.filteredBlogs = result;

    this.displayedBlogs = result.slice(0, this.visibleCount);

  }

  selectCategory(category: string) {

    this.selectedCategory = category;

    this.visibleCount = 6;

    this.applyFilters();

  }

  onSearchTextChange(value: string) {

    this.searchText = value;

    this.visibleCount = 6;

    this.applyFilters();

  }

  loadMore() {

    this.visibleCount += 3;

    this.displayedBlogs = this.filteredBlogs.slice(0, this.visibleCount);

  }

  onSubscribe() {

    if (!this.newsletterEmail.trim()) {

      alert('Please Enter Email');

      return;

    }

    alert('Thank You For Subscribing!');

    this.newsletterEmail = '';

  }

}