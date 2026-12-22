import {AbstractControl, ValidatorFn} from '@angular/forms';
export const dateFutureValidator: ValidatorFn=(control:AbstractControl)=>{
    if(!control.value){
        return null;
    }
    const date= new Date(control.value); //control.value récupére la date saisie dans le formulaire
    const maintenant = new Date();

    if(date <= maintenant){
        return {datePassee:true};
    }
    return null; //la date est valide
};