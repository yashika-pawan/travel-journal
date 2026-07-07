import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  // Aapke design ke saare cards ka dynamic data yahan hai
  private blogs = [
    {
      title: "The Silent Valleys",
      category: 'Destinations',
      description: 'Beautiful hidden places.',
      image: 'images/blog1.jpg'
    },
    {
      title: "Cherry Blossom",
      category: 'Destinations',
      description: 'Travel during spring.',
      image: 'images/blog2.jpg'
    },
    {
      title: 'Hidden Delhi',
      category: 'Food & Drink',
      description: 'Explore old streets.',
      image: 'images/blog3.jpg'
    },
    {
      title: 'Luxury Camping',
      category: 'Guides',
      description: 'Luxury experience.',
      image: 'images/blog4.jpg'
    },
    {
      title: 'Sustainable Travel',
      category: 'Guides',
      description: 'Travel responsibly.',
      image: 'images/blog5.jpg'
    },
    {
      title: 'Temple Architecture',
      category: 'Culture & Art',
      description: 'Explore ancient India.',
      image: 'images/blog6.jpg'
    }
  ];

  getBlogs() {
    return this.blogs;
  }
}