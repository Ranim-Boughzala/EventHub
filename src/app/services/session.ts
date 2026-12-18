import { Injectable,signal } from '@angular/core';
import {Utilisateur} from'../modeles/utilisateur';

@Injectable({providedIn:'root'})

export class Session {
    private utilisateurConnecte=signal<Utilisateur|null>(null);//signal de l'utilisateur connecté
    user=this.utilisateurConnecte.asReadonly();
    SeConnecter(email:string, mdp:string):boolean{
        if(email==='etudiant@iset.tn' &&mdp==='etudiant123'){
            this.utilisateurConnecte.set({email:email,nom:'Etudiant',role:'etudiant'});
            return true;
        }

        if(email==='club@iset.tn' &&mdp==='club123'){
            this.utilisateurConnecte.set({email:email,nom:'Organisateur',role:'organisateur'});
            return true;
        }
        return false;
    }

    SeDeconnecter():void{
        this.utilisateurConnecte.set(null);
    }

    estConnecte(): boolean {
        return this.utilisateurConnecte() !== null;
    }

     // Verifier si l'utilisateur est un organisateur
    estOrganisateur(): boolean {
    return this.utilisateurConnecte()?.role === 'organisateur';
    }
}

