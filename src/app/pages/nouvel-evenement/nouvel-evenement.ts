import { Component, inject } from '@angular/core';
import {ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import{Router} from '@angular/router';
import { Evenements } from '../../services/evenements';
import {Evenement,Categorie}from '../../modeles/evenement';
import { dateFutureValidator } from '../../validators/date-future';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private evenementService=inject(Evenements);
  private router=inject(Router);
  
  formulaire=new FormGroup({
    titre:new FormControl('',[Validators.required]),
    description:new FormControl('',[Validators.required]),
    categorie:new FormControl(<Categorie|''>'',[Validators.required]),
    club: new FormControl('',[Validators.required]),
    date:new FormControl('',[Validators.required,dateFutureValidator]),
    lieu:new FormControl('',[Validators.required]),
    capacite:new FormControl(5, [Validators.required,Validators.min(5)]),
    gratuit:new FormControl(true)
  });

  ajouterEvenement():void{
    if(this.formulaire.invalid){
      this.formulaire.markAllAsTouched();
      return ;
    }
    const valeurs=this.formulaire.getRawValue(); //récupérer toutes les valeurs du formulaire 
    const evenement:Evenement={
      id: Math.max(0,...this.evenementService.evenements().map(e => e.id)) + 1,
      titre: valeurs.titre ?? '',
      description: valeurs.description ?? '',
      categorie: valeurs.categorie as Categorie,
      club: valeurs.club ?? '',
      date: new Date(valeurs.date ?? ''),
      lieu: valeurs.lieu ?? '',
      capacite: valeurs.capacite ?? 1,
      placesReservees: 0,
      gratuit: valeurs.gratuit ?? true

    };

    this.evenementService.ajouter(evenement);
    this.router.navigate(['/evenements',evenement.id]); //redirection à la page événements aprés l'ajout du nouveau event
  }
}
