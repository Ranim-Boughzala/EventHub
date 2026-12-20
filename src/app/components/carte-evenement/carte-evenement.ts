import { Component,input } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import{BadgeCategorie}from '../badge-categorie/badge-categorie';
import{RouterLink}from '@angular/router';
import { DatePipe } from '@angular/common';
@Component({
  imports: [RouterLink,BadgeCategorie,DatePipe],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  evenement=input.required<Evenement>();
}
