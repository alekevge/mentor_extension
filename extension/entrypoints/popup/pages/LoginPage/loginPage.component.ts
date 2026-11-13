import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PocketBaseService } from '../../services/auth.provider';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth, User } from '../../services/auth.interface';
import { AuthRecord, LocalAuthStore } from 'pocketbase';
import { Router } from '@angular/router';

@Component({
    selector: 'login-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block p-4' },
    templateUrl: './loginPage.component.html',
    styleUrls: ['./loginPage.component.scss'],
    imports: [ReactiveFormsModule]
})
export class LoginPage {
    private http = inject(PocketBaseService);
    private storage = new LocalAuthStore();
    router = inject(Router) 

    form = new FormGroup({
        'login': new FormControl("", {nonNullable: true, validators: Validators.required}),
        'password': new FormControl("", {nonNullable: true, validators: Validators.required}),
    })


    async onSubmit(event: Event){
        if (!this.form.valid) return;
        
        const auth_data: Auth = this.form.getRawValue();
        this.http.login(auth_data).then((data)=>{
            this.saveAuthData(data);
            this.goToUserPage();
        }).catch((err)=>{
            console.error(err); debugger
        
        })
    }

    saveAuthData({token, record}:{token:string, record: AuthRecord}): void{
        this.storage.save(token,record)
    }

    goToUserPage(): void {
        this.router.navigate(['/user'])
    }
 }  