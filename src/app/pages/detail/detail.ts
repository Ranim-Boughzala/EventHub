import { Component, inject, input, computed } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
@Component({
  imports: [DatePipe, EtatPlacesPipe, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  id=input.required<string>(); //récupérer l'id de l'url
  private service =inject(Evenements); //accéder au service événement
  evenement=computed( () => this.service.trouver(Number(this.id()))); // créer une valeur réactive calculée  à partir de l'id

  private session=inject(Session);
  private reservations=inject(Reservations);
 // Calculer le nombre de places restantes
  placesRestantes=computed(() =>{
    const event=this.evenement();
    return event? event.capacite-event.placesReservees :0;
  });

  //verifier si user a déjà reservé
  dejaInscrit=computed(()=>{
    const utilisateur=this.session.user();
    const event=this.evenement();
    return utilisateur && event ? this.reservations.verifierReservation(utilisateur.email,event.id):false;
  });

  //verifier si l'évenement est terminé
  estTermine=computed(()=>{
    const event=this.evenement();
    return event? new Date(event.date).getTime()<Date.now():false;
  })
}

