import {AbstractControl,ValidationErrors,ValidatorFn}from '@angular/forms';
export function placesDisponiblesValidator(placesRestantes:number):ValidatorFn{
    return(control:AbstractControl)=>{
        if(control.value>placesRestantes){
            return{placesInsuffisantes:true};
        }
        return null;
    };
}

