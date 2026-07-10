import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './package-card.html',
  styleUrl: './package-card.css'
})
export class PackageCard {

  @Input() pkg: any;

}