import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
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
  @Output() errorChange = new EventEmitter<string>();

  city: string = '';
  weatherData: any;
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
      if (!newCity || newCity.trim() === '' ) {
        this.errorChange.emit('Veuillez entrer le nom d\'une ville ❗');
        this.weatherData = null;
        return
      }
        if (newCity !== oldCity) {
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
    this.errorChange.emit(''); // ← réinitialise l'erreur avant la recherche
    this.loading = true;    // ← active le loader

  this.weatherService.getWeather(this.city).subscribe(
    (data: any) => {
      this.weatherData = data;
      this.errorChange.emit(''); // ← efface l'erreur si succès
      this.loading = false;
    },
    (error) => {
      this.loading = false;
      this.weatherData = null; // ← efface les anciennes données
      if (error.status === 404) {
        this.errorChange.emit('Ville introuvable 😕');
      } else {
        this.errorChange.emit('Erreur réseau ❌');
      }
    }
  );
}

}
