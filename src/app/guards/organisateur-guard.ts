import { CanActivateFn, Router } from '@angular/router';
import {Session}from '../services/session';
import {inject} from '@angular/core';
export const organisateurGuard: CanActivateFn = () => {
  const session=inject(Session);
  const router=inject(Router);
  if(session.estOrganisateur()){
    return true;
  }
  if(session.estConnecte()){
    return router.createUrlTree(['/evenements']);
  }
  return router.createUrlTree(['/connexion']);
  
};
