<template>
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-title>My App</ion-title>
        </ion-toolbar>
      </ion-header>
  
      <ion-content class="ion-padding">
        <!-- Ionic components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Welcome</ion-card-title>
          </ion-card-header>
          <ion-card-content> This app runs on web, iOS, and Android! </ion-card-content>
        </ion-card>
  
        <!-- Tailwind still works! -->
        <div class="mt-4 p-4 bg-blue-100 rounded-lg">
          <p class="text-blue-800 font-medium">Mix Ionic and Tailwind as needed.</p>
        </div>
  
        <ion-button expand="block" class="mt-4"> Get Started </ion-button>
      </ion-content>
    </ion-page>
  </template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
} from '@ionic/vue'
</script>