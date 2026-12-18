import { Service, Injectable, signal } from '@angular/core';
import {Evenement}from '../modeles/evenement';
import {evenements}from '../donnees/evenements';

@Injectable({
    providedIn:'root',
})
export class Evenements {
    private listeEvenements=signal<Evenement[]>(evenements);//signal de la liste des événements
    evenements=this.listeEvenements.asReadonly();//signal en lecture seule

    //récupérer un evénement à partir de son id
    trouver(id:number):Evenement|undefined{
        return this.listeEvenements().find(e=>e.id === id);
    }
    //ajouter un nouveau evenement
    ajouter(event:Evenement):void{
        this.listeEvenements.update(liste=>[...liste,event]);
    }
    //augmenter le nombre de places réservées
    reserver(id:number, nbplaces:number):void{
        this.listeEvenements.update(liste=>{
            return liste.map(e=>{
                if(e.id===id && e.placesReservees<e.capacite){
                    return {...e,placesReservees:e.placesReservees+nbplaces};
                }
                return e;
            });
        });
    }

    //liberer une place réservée
    liberer(id:number,nbplaces:number):void{
        this.listeEvenements.update(liste=>{
            return liste.map(e=>{
                if(e.id===id && e.placesReservees>0){
                    return {...e,placesReservees:e.placesReservees-nbplaces};
                }
                return e;
            });
        });
    }
}
