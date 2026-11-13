import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../services/auth.provider';
import { NewUser } from '../../services/auth.interface';
import { LocalAuthStore } from 'pocketbase';


@Component({
    selector: 'registration-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block p-4' },
    templateUrl: './registrationPage.component.html',
    styleUrls: ['./registrationPage.component.scss'],
    imports: [ReactiveFormsModule]
})
export class RegistrationPage { 
    private http = inject(PocketBaseService);
    storage = new LocalAuthStore()

    form = new FormGroup({
        'username': new FormControl("", {nonNullable: true, validators: Validators.required}),
        'password': new FormControl("", {nonNullable: true, validators: Validators.required}),
        'name':     new FormControl("", {nonNullable: true, validators: Validators.required}),
        'surname':  new FormControl("", {nonNullable: true, validators: Validators.required})
    })

    async onSubmit(event: Event){
        console.log("log", this.form.valid, this.form.value)
        if (!this.form.valid) return;
        
        const new_user: NewUser = this.form.getRawValue();
        
        this.http.createUser(new_user).then((data)=>{
           
            console.log("data",data);
             
            debugger; }).catch((err)=>console.error(err))
        debugger
    }

}  