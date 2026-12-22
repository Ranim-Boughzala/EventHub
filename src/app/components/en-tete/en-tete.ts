import { Component,inject,computed } from '@angular/core';
import {RouterLink} from '@angular/router';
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
 
  private reservationService = inject(Reservations);
  nombreReservations = computed(() =>
  this.reservationService.reservations().length);
  
  deconnecter():void{
    this.session.SeDeconnecter();
  }
}
