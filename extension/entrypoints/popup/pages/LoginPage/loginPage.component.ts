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

type InputColor = 'black'|'red'; 

interface FormColors {
    username: InputColor,
    password: InputColor
}

@Component({
    selector: 'login-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
   // host: { class: 'block p-4' },
    templateUrl: './loginPage.component.html',
    styleUrls: ['./loginPage.component.scss'],
    imports: [ReactiveFormsModule, Button, InputComponent]
})
export class LoginPage {
    private http = inject(PocketBaseService);
    private storage = new LocalAuthStore();
    private router = inject(Router);
    private destroyRef = inject(DestroyRef);
    protected btn_class: string = CUSTOM_OUTLINE;
    protected txt_class: string = "bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent";

    protected usernameInput = viewChild<InputComponent>('username');
    protected passwordInput = viewChild<InputComponent>('password');

    protected err_msg:string|null = null;
    protected form = new FormGroup({
        'username': new FormControl("", {nonNullable: true, validators: [Validators.required, Validators.minLength(5), Validators.maxLength(12), usernameValidator]}),
        'password': new FormControl("", {nonNullable: true, validators: [Validators.required, Validators.minLength(8)]}),
    })


    protected inputColor = signal<FormColors>({username: "black", password: "black"})

    protected loadingState  = signal<ButtonLoadingState>({
        loading: false,
        loadingText: 'Авторизация',
        disableOnLoading: true,
      });

    constructor() {
        this.form.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
            if (this.err_msg !== null) this.err_msg = null;
        });
    }

    async onSubmit(event: Event){
        if (!this.form.valid) return this.checkFormError();
        
        this.setMsg(null);
        const auth_data: Auth = this.form.getRawValue();

        this.setLoading(true);
        this.http.login(auth_data).then((data)=>{
            this.saveAuthData(data);
            this.goToUserPage();
        }).catch((err)=>{
            console.error(err); 
            this.setMsg(err.response.message)
        }).finally(()=>{
            this.setLoading(false)
        })
    }

    saveAuthData({token, record}:{token:string, record: AuthRecord}): void{
        this.storage.save(token,record);
        browser.storage.local.set({"pocketbase_auth": JSON.stringify({token: token, record:record})})
    }

    goToUserPage(): void {
        window.location.reload();
    }

    setMsg(text:string|null){
        this.err_msg = text;
    }

    setLoading(state:boolean){
        this.loadingState.update((val)=>{ return {...val, loading: state}})
    }

    checkFormError(): void {
        const username = this.form.controls.username;
        const password = this.form.controls.password;

        if (username.errors!==null) {
            this.inputColor.update((val)=>{return {...val, username:'red'}})
            this.usernameInput()!.focus();
            switch (Object.keys(username.errors)[0]) {
                case 'required': this.setMsg('Введите логин');
                    break;

                case 'minlength': this.setMsg('Логин: минимум 5 символа');
                    break;

                case 'maxlength': this.setMsg('Логин: максимум 12 символов');
                    break;

                case 'usernamePattern': this.setMsg('Логин: только латиница, цифры и _ (без пробелов)');
                    break;
                default:
                    console.error("Косяк валидации",Object.keys(username.errors)[0])
                    break;
            }
        }
        else {
            if (password.errors !== null){
                this.inputColor.update((val)=>{return {...val, password:'red'}});
                this.passwordInput()!.focus();

                switch (Object.keys(password.errors)[0]) {
                    case 'required': this.setMsg('Введите пароль.');
                        break;

                    case 'minlength': this.setMsg('Пароль: минимум 8 символа.');
                        break;

                    default:
                        console.error("Косяк валидации",Object.keys(password.errors)[0])
                        break;
                }
            }
        }
    }
    
    resetError(){
        this.setMsg(null);
        this.inputColor.set({username: "black", password: "black"});
    }

 }  
