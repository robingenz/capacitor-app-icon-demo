import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { AppIcon } from '@capacitor-community/app-icon';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, CommonModule],
})
export class HomePage implements OnInit {
  currentIcon: string = '';

  constructor() {}

  async ngOnInit() {
    await this.getCurrentIcon();
  }

  async getCurrentIcon() {
    try {
      const result = await AppIcon.getName();
      this.currentIcon = result.value || 'default';
    } catch (error) {
      console.error('Error getting current icon:', error);
    }
  }

  async setRedIcon() {
    try {
      await AppIcon.change({ name: 'red_icon', suppressNotification: true, disable: ['blue_icon'] });
      await this.getCurrentIcon();
      console.log('Icon changed to red');
    } catch (error) {
      console.error('Error changing icon to red:', error);
    }
  }

  async setBlueIcon() {
    try {
      await AppIcon.change({ name: 'blue_icon', suppressNotification: true, disable: ['red_icon'] });
      await this.getCurrentIcon();
      console.log('Icon changed to blue');
    } catch (error) {
      console.error('Error changing icon to blue:', error);
    }
  }
}
