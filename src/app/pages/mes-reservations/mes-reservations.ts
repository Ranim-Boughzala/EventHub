import { Component,inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';
@Component({
  imports: [DatePipe],
  selector: 'app-mes-reservations',
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private session=inject(Session);
  private reservationService=inject(Reservations);
  private evenementService=inject(Evenements);

  //récupérer les réservations si l'utilisateur est connecté
  get mesReservations(){
    const utilisateur=this.session.user();
    if(!utilisateur){
      return [];
    }
    return this.reservationService.recupererReservations(utilisateur.email);
  }

  //récupérer les informations de l'évenement
  trouverEvenement(id:number){
    return this.evenementService.trouver(id);
  }

  //annuler une réservation
  annuler(id:number):void{
    this.reservationService.annulerReservation(id);
  }
}
