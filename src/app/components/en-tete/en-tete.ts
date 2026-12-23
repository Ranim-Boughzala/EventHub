import { Component,inject,computed } from '@angular/core';
import {RouterLink, Router} from '@angular/router';
import {Session} from "../../services/session";
import { Reservations } from '../../services/reservations';
@Component({
  imports: [RouterLink],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  private session=inject(Session);
  user=this.session.user;
  private router=inject(Router);
 
  private reservationService = inject(Reservations);
  nombreReservations = computed(() =>
  this.reservationService.reservations().length);
  
  deconnecter():void{
    this.session.SeDeconnecter();
    this.router.navigate(['/connexion']);
  }
}
