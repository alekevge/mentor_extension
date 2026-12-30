import { getErrorMsg } from '@/entrypoints/general/func';
import { Injectable, signal } from '@angular/core';


@Injectable({ providedIn: 'root' })
export class ErrorMsgsService {

    isVisible = signal<boolean>(false)
    msg = signal<string> ('');

    showError(err){
        const msg = getErrorMsg(err);
        this.msg.set(msg);
        this.toggleAlertDialog(true)
    }
 
    toggleAlertDialog(state:boolean){
        this.isVisible.set(state);
    }

}