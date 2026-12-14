import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { PocketBaseService } from '../../services/Auth/auth.provider';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/Auth/auth.interface';
import { AuthRecord, LocalAuthStore } from 'pocketbase';
import { Router } from '@angular/router';
import { Button, ButtonLoadingState, InputComponent } from '../../components/lib/components';
import { CUSTOM_OUTLINE } from '../../components/lib/components/button/custom';
import { usernameValidator } from '../../general/validators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
    selector: 'students-list',
    changeDetection: ChangeDetectionStrategy.OnPush,
   // host: { class: 'block p-4' },
    templateUrl: './studentsList.component.html',
    styleUrls: ['./studentsList.component.scss'],
    imports: [ReactiveFormsModule, Button, InputComponent]
})
export class StudentsList {
    private http = inject(PocketBaseService);
    private storage = new LocalAuthStore();
    private router = inject(Router);
    private destroyRef = inject(DestroyRef);
    protected btn_class: string = CUSTOM_OUTLINE;
    protected txt_class: string = "bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent";

    protected usernameInput = viewChild<InputComponent>('username');
    protected passwordInput = viewChild<InputComponent>('password');

    protected err_msg:string|null = null;

    protected students_list = signal<any[]> ([])


    protected loadingState  = signal<ButtonLoadingState>({
        loading: false,
        loadingText: 'Авторизация',
        disableOnLoading: true,
      });

      constructor(){

        this.loadData();
      }

      loadData(){
        const pb = this.http.pb; // понадобится геттер

  console.log('isValid:', pb.authStore.isValid);
  console.log('model:', pb.authStore.model);
  console.log('isMentor:', pb.authStore.model?.isMentor);

  this.http.getStudents()
    .then((data) => {
        this.saveStudents(data);
        console.log('list', data)}
    )
    .catch((err) => console.error('err', err));
      }
    
    saveStudents(students: any){
        this.students_list.set(students);
    }
 }  
