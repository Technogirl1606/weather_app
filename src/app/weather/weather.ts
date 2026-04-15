
import { Component } from '@angular/core';
import { WeatherService } from '../weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './weather.html',
})
export class WeatherComponent {

  city: string = 'Dakar';
  weatherData: any;
  erreur: string = '';
  errorMessage: string = '';
  loading: boolean = false;



  constructor(private weatherService: WeatherService) {}

 ngOnInit() {
    this.searchWeather(); // charge Dakar automatiquement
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