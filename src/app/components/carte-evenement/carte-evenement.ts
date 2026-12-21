import { Component,input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import{BadgeCategorie}from '../badge-categorie/badge-categorie';
import{RouterLink}from '@angular/router';
import { DatePipe } from '@angular/common';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
@Component({
  imports: [RouterLink,BadgeCategorie,DatePipe,EtatPlacesPipe],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  evenement=input.required<Evenement>();
  
  favori=output<Evenement>(); //envoyer au parent
  ajouterAuxFavoris():void{
    this.favori.emit(this.evenement());
  }

  estTermine():boolean{
    return new Date(this.evenement().date).getTime() < Date.now();
  }
}
