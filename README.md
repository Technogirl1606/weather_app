# 🌤️ WeatherApp

> Une application météo moderne qui fournit des prévisions en temps réel basées sur la localisation de l'utilisateur ou une recherche mondiale.

## 📱 Aperçu
![Capture d'écran de l'application](https://placeholder.com)

## 🌟 Fonctionnalités

- 🔍 **Recherche mondiale** : Accès aux données météo de n'importe quelle ville.
- 🌡️ **Données détaillées** : Température actuelle, ressenti, taux d'humidité et vitesse du vent, Levé du soleil, Couché du soleil.
- 🎨 **UI** : Composants modulaires et design responsive


## 🛠️ Stack Technique
- **Framework** : Angular CLI (v21+)
- **Styling** : Bootstrap 
- **API** : [OpenWeatherMap API](https://openweathermap.org)
- **HTTP Client** : Services Angular pour les appels API


## ⚙️ Installation et Configuration

### 1. Cloner le projet
```bash
git clone https://github.com
cd weather-app
```

### 2. Obtenir une clé API
1. Crée un compte sur [OpenWeatherMap](https://openweathermap.org).
2. Génère une **API Key** gratuite.

### 3. Configuration de l'environnement
Angular utilise le dossier `src/weather/`. Modifiez le fichier `weather.ts` :
```typescript
export const weatherService = {
  production: false,
  weatherApiKey: 'VOTRE_CLE_API_ICI'
};
```  

### 4. Lancer l'application
```bash
npm install
ng serve
```
Rendez-vous sur `http://localhost:4200/`.

## 🚀 Utilisation
Une fois l'application lancée, utilisez la barre de recherche en haut pour explorer le climat d'une autre ville.

## 📈 Améliorations futures
- [ ] Ajout d'un graphique de l'évolution de la température sur 24h.
- [ ] Système d'alerte en cas de phénomènes météo extrêmes.
- [ ] Support multilingue.
- [ ] Ajout de la géolocalisation :Détection automatique de votre ville 
- [ ] Interface dynamique : L'arrière-plan change en fonction des conditions météo (soleil, pluie, neige).
- [ ] Prévisions : Affichage des prévisions sur les 5 prochains jours.
- [ ] Unités : Conversion dynamique Celsius / Fahrenheit

### Les images de chaque parti de l'application
![quand on recherche une ville existante](images/donneeValide.jpeg)
![quand on entre une donnée invalide](images/villeIntrouvable.jpeg)
![quand on clique sur recherche sans rien entré](images/aucuneVille.jpeg)

