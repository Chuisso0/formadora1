import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
// 1. Troque o 'Router' por 'RouterLink' aqui:
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // 2. Coloque o RouterLink no lugar do Router aqui:
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, RouterLink],
})
export class HomePage {
  // 3. Como vamos usar o routerLink direto no HTML, você nem precisa injetar o Router aqui no construtor!
  constructor() { }
}