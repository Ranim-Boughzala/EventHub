import { Component,inject } from '@angular/core';
import { FormGroup,FormControl,Validators,ReactiveFormsModule } from '@angular/forms';
import {Router}from '@angular/router';
import { Session } from '../../services/session';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private session=inject(Session);
  private router=inject(Router);

  erreur=false;
  formulaire=new FormGroup({
    email:new FormControl('',{nonNullable:true, validators:[Validators.required,Validators.email]}),
    mdp:new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  connecter(){
    if(this.formulaire.invalid){
      this.formulaire.markAllAsTouched();
      return;
    }
    const valeurs=this.formulaire.getRawValue();
    const res=this.session.SeConnecter(valeurs.email,valeurs.mdp);
    if(res){
      this.erreur=false;
      this.router.navigate(['/evenements']);
    }else{
      this.erreur=true;
    }
  }

}
