import { Injectable, inject, signal } from '@angular/core';
import {reservation} from '../modeles/reservation';
import {Evenements}from './evenements';

@Injectable({providedIn:'root'})

export class Reservations {
    private listeReservations=signal<reservation[]>([]);//signal de la liste des réservations
    reservations=this.listeReservations.asReadonly();//signal en lecture seule
    private evenements=inject(Evenements);//injection du service Evenements

    //récupérer les réservations d'un étudiant
    recupererReservations(email:string):reservation[]{
        return this.listeReservations().filter(r=>r.email===email);
    }

    //vérifier la réservation est déja faite ou pas
    verifierReservation(email:string,evenementId:number):boolean{
        return this.listeReservations().some(r=>r.email===email && r.evenementId===evenementId);
    }

    //ajouter une réservation
    ajouterReservation(res:reservation):boolean{
      const evenement=this.evenements.trouver(res.evenementId);
      if(evenement!==undefined){
      const placesDisp=evenement.capacite-evenement.placesReservees;
        if(res.nbPlaces>0 && res.nbPlaces<=placesDisp && !this.verifierReservation(res.email,res.evenementId)){
            this.listeReservations.update(liste=>[...liste,res]);   
            this.evenements.reserver(res.evenementId,res.nbPlaces);//màj des places de l'evenement
            return true;
        }}
        return false;
}
//annuler une réservation
    annulerReservation(id:number):void{
        const reservation=this.listeReservations().find(r=>r.id===id);
        if(reservation){
            this.listeReservations.update(liste=>liste.filter(r=>r.id!==id));
            this.evenements.liberer(reservation.evenementId,reservation.nbPlaces);//màj des places de l'evenement
        }
    }
}
