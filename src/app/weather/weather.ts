import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class WeatherComponent implements OnInit {

  city: string = 'Dakar';
  weatherData: any;
   erreur: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  currentTime: string = '';
  currentDate: string = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.searchWeather();
    this.updateTime();

    setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
    this.currentDate = now.toLocaleDateString();
  }

 searchWeather() {

  // ❗ CAS 1 : champ vide
  if (!this.city || this.city.trim() === '') {
    this.errorMessage = 'Veuillez entrer une ville ❗';
    this.weatherData = null;
    return;
  }

  

  this.weatherService.getWeather(this.city).subscribe(
    (data: any) => {
      this.weatherData = data;
      this.loading = false;
    },
    (error) => {
      this.loading = false;

      // ❗ CAS 2 : ville introuvable
      if (error.status === 404) {
        this.errorMessage = 'Ville introuvable 😕';
      } else {
        this.errorMessage = 'Erreur réseau ❌';
      }
    }
  );
}
}