import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../services/auth.provider';
import { NewUser } from '../../services/auth.interface';


@Component({
    selector: 'mentor-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block p-4' },
    templateUrl: './mentorPage.component.html',
    styleUrls: ['./mentorPage.component.scss'],
    imports: [ReactiveFormsModule]
})
export class MentorPage { 
    private http = inject(PocketBaseService);



}  