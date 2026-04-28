import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherCardComponent } from './weather-card/weather-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, WeatherCardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  city: string = '';
  searchedCity: string = '';
  erreur: string | null = null;

   searchCity() {
    this.searchedCity = this.city.trim();
  }

  recevoirErreur(msg: string) {
    this.erreur = msg;
  }
}