import { Component, inject,input,OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup,FormControl,Validators} from '@angular/forms';
import { Session } from '../../services/session';
import { Evenements} from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { nomCompletValidator } from '../../validators/nom-complet';
import { placesDisponiblesValidator } from '../../validators/places-disponibles';
import {RouterLink}from '@angular/router';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  private session=inject(Session);
  private evenement=inject(Evenements);
  private reservationService=inject(Reservations);
  id=input.required<string>(); //signal de lecture obligatoire
  placesRestantes=0;
  formulaire!: FormGroup;

  confirmation=false;
  erreur='';

  ngOnInit(): void {

    const evenement = this.evenement.trouver(Number(this.id()));

    if (!evenement) {
      console.log('Événement introuvable !');
      return;
    }

    this.placesRestantes =
      evenement.capacite - evenement.placesReservees;
      console.log('Places restantes :', this.placesRestantes);
  this.formulaire=new FormGroup({
    nom: new FormControl(this.session.user()?.nom??'',[Validators.required,nomCompletValidator]),
    telephone: new FormControl('',[Validators.required,Validators.pattern(/^[0-9]{8}$/)])  ,
    nbPlaces: new FormControl(1,[Validators.required,Validators.min(1),Validators.max(4),placesDisponiblesValidator(this.placesRestantes)]),
    reglement: new FormControl(false,[Validators.requiredTrue])
});
  }
reserver():void{
  if(this.formulaire.invalid){
    this.formulaire.markAllAsTouched();
    return;
  }
  const utilisateur=this.session.user();
  if(!utilisateur){
    return;
  }
 
  //récupération des données de la réservation
  const reservation={
    id:this.reservationService.reservations().length+1, //récupérer le numéro de la réservation
    evenementId:Number(this.id()),
    email:utilisateur.email,
    nbPlaces:this.formulaire.value.nbPlaces,
    telephone:this.formulaire.value.telephone,
    dateReservation:new Date()

  };
  const resultat =this.reservationService.ajouterReservation(reservation);
  if(resultat){
    this.confirmation=true;
    this.erreur='';
  }else{
    this.erreur='Impossible d`effectuer  cette réservation. Vérifiez les places disponibles ou votre inscription.';
  }
}
}
