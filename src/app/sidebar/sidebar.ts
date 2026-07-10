import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  @Input() searchText = '';

  @Input() selectedCategory = 'All Stories';

  @Output() searchTextChange = new EventEmitter<string>();

  @Output() categorySelected = new EventEmitter<string>();

  categories = [
    'All Stories',
    'Destinations',
    'Culture & Art',
    'Guides',
    'Food & Drink'
  ];

  searchChanged() {

    this.searchTextChange.emit(this.searchText);

  }

 selectCategory(category: string) {

  this.selectedCategory = category;

  this.categorySelected.emit(category);

 }
}