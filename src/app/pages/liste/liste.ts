import { Component, inject, signal} from '@angular/core';
import { Evenements } from '../../services/evenements';
import {CarteEvenement}from '../../components/carte-evenement/carte-evenement';
import{Evenement, Categorie} from '../../modeles/evenement';
import { FormsModule } from '@angular/forms';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
@Component({
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  private Service = inject(Evenements); //récupérer le service événement
  evenements=this.Service.evenements; //récupérer le signal contenant la liste depuis le service
  favori=signal<Evenement[]>([]); //signal pour stocker les événements favoris
  ajouterFavori(event: Evenement):void{
    if(!this.favori().some(e => e.id === event.id)){
      this.favori.update(liste=> [...liste,event]);
  }
}
  recherche: string='';
  categorie: Categorie |'Toutes'='Toutes';

  tri:string='dateCroissante';

}
