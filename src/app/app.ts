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
    if (!this.city.trim()) {
      this.erreur = "Veuillez entrer le nom d'une ville.";
      return;
    }
    this.erreur = null;
    this.searchedCity = this.city; // ← déclenche la recherche
  }
}