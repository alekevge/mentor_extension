import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../../services/Auth/auth.provider';
import { StudentsList } from '../../../components/StudentsList/studentsList.component';




@Component({
    selector: 'mentor-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block p-4' },
    templateUrl: './mentorPage.component.html',
    styleUrls: ['./mentorPage.component.scss'],
    imports: [ReactiveFormsModule, StudentsList]
})
export class MentorPage { 
    private http = inject(PocketBaseService);



}  