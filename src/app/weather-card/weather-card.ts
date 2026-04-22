import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { WeatherService } from '../weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.css'
})
export class WeatherCardComponent implements OnInit, OnChanges {
  @Input() cityInput: string ='';

  city: string = '';
  weatherData: any;
  erreur: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  currentTime: string = '';
  currentDate: string = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.updateTime();
    setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['cityInput']){
      const newCity = changes['cityInput'].currentValue;
      const oldCity = changes['cityInput'].previousValue;
      //ne relance la recherche que si la nouvelle ville est différente de l'ancienne et n'est pas vide
      if (newCity && newCity.trim() !== '' && newCity !== oldCity) {
        this.city = newCity;
        this.searchWeather();
      }
    }
  }

  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
    this.currentDate = now.toLocaleDateString();
  }

  searchWeather() {
  if (!this.city || this.city.trim() === '') {
    this.errorMessage = 'Veuillez entrer une ville ❗';
    this.weatherData = null;
    return;
  }

  this.errorMessage = ''; // ← réinitialise l'erreur avant la recherche
  this.loading = true;    // ← active le loader

  this.weatherService.getWeather(this.city).subscribe(
    (data: any) => {
      this.weatherData = data;
      this.errorMessage = ''; // ← efface l'erreur si succès
      this.loading = false;
    },
    (error) => {
      this.loading = false;
      this.weatherData = null; // ← efface les anciennes données
      if (error.status === 404) {
        this.errorMessage = 'Ville introuvable 😕';
      } else {
        this.errorMessage = 'Erreur réseau ❌';
      }
    }
  );
}

}
