import { ChangeDetectionStrategy, Component, inject, signal, Signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../../services/Auth/auth.provider';
import { StudentsList } from '../../../components/StudentsList/studentsList.component';
import { ActivatedRoute } from '@angular/router';
import { User } from '@/entrypoints/popup/services/Auth/auth.interface';


@Component({
    selector: 'student-profile-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block' },
    templateUrl: './studentProfilePage.component.html',
    styleUrls: ['./studentProfilePage.component.scss'],
    imports: [ReactiveFormsModule, StudentsList]
})
export class StudentProfilePage { 
    private http = inject(PocketBaseService);
    private router = inject(ActivatedRoute);

    protected studentId: string = this.router.snapshot.paramMap.get('id') ?? '';

    protected profile = signal<User|null> (null);


    constructor(){
        this.loadProfile(this.studentId);
    }

    loadProfile(id:string){
        this.http.getStudent(id)
                 .then((data)=>{ this.profile.set(data)})
                 .catch((err)=>{console.error("err_" , err)})

    }
}  