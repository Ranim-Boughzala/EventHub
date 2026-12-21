import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
@Pipe({
  name: 'triEvenements',
})
export class TriEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    tri:string='dateCroissante'
  ):Evenement[]{
    return [...evenements].sort((a,b) =>{
      if(tri=='dateCroissante'){
        return new Date(a.date).getTime()-new Date(b.date).getTime();
      }
      if(tri=='dateDecroissante'){
        return new Date(b.date).getTime()-new Date(a.date).getTime();
      }
      if(tri=='placesRestantes'){
        const placesA=a.capacite-a.placesReservees;
        const placesB=b.capacite-b.placesReservees;
        return placesA - placesB;
      }
      return 0;
    })
  }
  }

