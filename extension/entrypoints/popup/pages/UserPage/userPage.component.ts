import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../services/auth.provider';
import { NewUser } from '../../services/auth.interface';


@Component({
    selector: 'user-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block p-4' },
    templateUrl: './userPage.component.html',
    styleUrls: ['./userPage.component.scss'],
    imports: [ReactiveFormsModule]
})
export class UserPage { 
    private http = inject(PocketBaseService);



}  