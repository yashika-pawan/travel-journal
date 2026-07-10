import { Injectable } from '@angular/core';

export interface Blog {
  id: number;
  title: string;
  category: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  private blogs: Blog[] = [

    {
      id: 1,
      title: "The Silent Valleys of Leh: A Photographer's Dawn",
      category: "Photography",
      description: "Witnessing the first light hit the Thiksey Monastery is a spiritual experience that defies words and leaves an everlasting impression.",
      author: "Ayaan Mehta",
      date: "Oct 12, 2024",
      readTime: "6 Min",
      image: "images/blog1.jpg"
    },

    {
      id: 2,
      title: "Japan's Cherry Blossom: Beyond the Tourist Traps",
      category: "International",
      description: "Finding tranquility in the lesser-known prefectures during the most beautiful time of the year.",
      author: "Sarah Jenkins",
      date: "Oct 15, 2024",
      readTime: "7 Min",
      image: "images/blog2.jpg"
    },

    {
      id: 3,
      title: "Hidden Culinary Gems of Old Delhi",
      category: "Food",
      description: "Beyond the spice markets, discover the secret spice markets and century-old sweet shops tucked in the narrowest lanes.",
      author: "Priya Sharma",
      date: "Oct 18, 2024",
      readTime: "9 Min",
      image: "images/blog3.jpg"
    },

    {
      id: 4,
      title: "Rethinking Luxury: The Nomadic Glamping Experience",
      category: "Lifestyle",
      description: "Why modern travelers are trading five-star hotels for the million-star views of the Thar Desert.",
      author: "Anil Kapoor",
      date: "Sep 29, 2024",
      readTime: "6 Min",
      image: "images/blog4.jpg"
    },

    {
      id: 5,
      title: "Sustainable Travel: Packing for the Himalayas",
      category: "Guides",
      description: "How to minimize your footprint while trekking through the world's most fragile ecosystems.",
      author: "David Chen",
      date: "Oct 09, 2024",
      readTime: "12 Min",
      image: "images/blog5.jpg"
    },

    {
      id: 6,
      title: "The Architecture of Faith: South India's Temples",
      category: "Culture",
      description: "Exploring the Dravidian marvels that have stood the test of time and empires.",
      author: "Meenakshi R.",
      date: "Sep 25, 2024",
      readTime: "15 Min",
      image: "images/blog6.jpg"
    }

  ];

  getBlogs(): Blog[] {
    return this.blogs;
  }

}