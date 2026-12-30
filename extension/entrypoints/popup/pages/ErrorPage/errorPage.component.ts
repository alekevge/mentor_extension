import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ErrorMsgsService } from '../../services/errorMsgs/errorMsgs.provider';
import { CUSTOM_OUTLINE } from '../../components/lib/components/button/custom';
import { AlertDialog, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, Button } from '../../components/lib/components';

@Component({
    selector: 'error-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Button,
                AlertDialog,
                AlertDialogHeader,
                AlertDialogFooter,
                AlertDialogTitle,
                AlertDialogDescription],
    host: { class: 'block p-4' },
    templateUrl: './errorPage.component.html',
    styleUrls: ['./errorPage.component.scss']
})
export class ErrorPage { 

       errorService = inject(ErrorMsgsService);
       protected btn_class: string = CUSTOM_OUTLINE;
    
       showDialog = this.errorService.isVisible;
       err_msg = this.errorService.msg;
        
       close(){
        this.errorService.toggleAlertDialog(false);
       }
}  