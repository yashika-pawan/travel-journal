import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Humne yahan AppComponent kar diya

bootstrapApplication(AppComponent, appConfig) // Yahan bhi AppComponent kar diya
  .catch((err) => console.error(err));