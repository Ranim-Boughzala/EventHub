import {AbstractControl,ValidationErrors,ValidatorFn}from '@angular/forms';
export const nomCompletValidator:ValidatorFn=(control:AbstractControl)=>{
    const nom=control.value?.trime();
    if(!nom){
        return null;
    }
    const mots=nom.split(/\s+/);
    if(mots.length<2){
        return {nomIncomplet: true};
    }
    return null;
}