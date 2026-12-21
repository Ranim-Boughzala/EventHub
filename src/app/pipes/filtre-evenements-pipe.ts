import { Pipe, PipeTransform } from '@angular/core';
import {Evenement , Categorie} from '../modeles/evenement';
@Pipe({
  name: 'filtreEvenements',
})
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche:string='',
    categorie: Categorie | 'Toutes'
    
  ):Evenement[]{
    const texte=recherche.toLowerCase().trim();
    return evenements.filter(event =>{
      const TitreClub=event.titre.toLowerCase().includes(texte)||event.club.toLowerCase().includes(texte);
      const cat=categorie==='Toutes' || event.categorie===categorie;
      return TitreClub && cat;
    });
  }
    
}
