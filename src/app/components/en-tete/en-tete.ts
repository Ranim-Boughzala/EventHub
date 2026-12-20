import { Component,inject } from '@angular/core';
import {RouterLink} from '@angular/router';
import {Session} from "../../services/session";
@Component({
  imports: [RouterLink],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  private session=inject(Session);
  user=this.session.user;
  
  deconnecter():void{
    this.session.SeDeconnecter();
  }
}
