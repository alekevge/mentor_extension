import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PocketBaseService } from '../../services/Auth/auth.provider';
import { Auth, NewUser } from '../../services/Auth/auth.interface';
import { AuthRecord, LocalAuthStore } from 'pocketbase';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, Button, ButtonLoadingState, InputComponent } from '../../components/lib/components';
import { CUSTOM_OUTLINE } from '../../components/lib/components/button/custom';
import { TXT_CLASS } from '../../general/consts';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { nameValidator, usernameValidator } from '../../general/validators';
import { Router } from '@angular/router';

type InputColor = 'black'|'red'; 

interface FormColors {
    username: InputColor,
    password: InputColor,
    name: InputColor,
    surname: InputColor,
}

@Component({
    selector: 'registration-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'position:relative' },
    templateUrl: './registrationPage.component.html',
    styleUrls: ['./registrationPage.component.scss'],
    imports: [ReactiveFormsModule, Button, InputComponent,
            AlertDialog,
            AlertDialogHeader,
            AlertDialogFooter,
            AlertDialogTitle,
            AlertDialogDescription,
            AlertDialogAction,
            AlertDialogCancel
     ]
})
export class RegistrationPage { 
    private http = inject(PocketBaseService);
    private destroyRef = inject(DestroyRef);
    private router = inject(Router);
    private storage = new LocalAuthStore();
    protected btn_class: string = CUSTOM_OUTLINE;
    protected txt_class: string = TXT_CLASS;
    
    err_msg = signal<string|null>(null)

    protected loadingState  = signal<ButtonLoadingState>({
        loading: false,
        loadingText: 'Регистрация',
        disableOnLoading: true,
      });

    usernameInput = viewChild('username', { read: InputComponent })
    passwordInput = viewChild('password', { read: InputComponent })
    nameInput = viewChild('name', { read: InputComponent })
    surnameInput = viewChild('surname', { read: InputComponent })

    form = new FormGroup({
        'username': new FormControl("", {nonNullable: true, validators: [Validators.minLength(5), Validators.maxLength(12), usernameValidator]}),
        'password': new FormControl("", {nonNullable: true, validators: [Validators.required, Validators.minLength(8)]}),
        'name':     new FormControl("", {nonNullable: true, validators: [Validators.minLength(3), Validators.maxLength(15), nameValidator]}),
        'surname':  new FormControl("", {nonNullable: true, validators: [Validators.minLength(3), Validators.maxLength(15), nameValidator]})
    })

    protected inputColor = signal<FormColors>({username: "black", password: "black", name: 'black', surname: "black"})
    
    showDialog = false;

    constructor(){
        this.form.valueChanges
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
                if (this.err_msg !== null) this.setMsg(null);
            });
    }


    async onSubmit(event: Event){
        if (!this.form.valid) return this.checkFormError();

        this.setLoading(true);
        const new_user: NewUser = this.form.getRawValue();
        
        this.http.createUser(new_user)
            .then((data)=>{           
                this.toggleDialog(true);
            })
            .catch((err)=>{
                console.error(err);
                this.setMsg(err.response.message || err.cause.message);
            })
            .finally(()=>this.setLoading(false))
    }

    setMsg(text:string|null){
        this.err_msg.set(text);
    }

    setLoading(state:boolean){
        this.loadingState.update((val)=>{ return {...val, loading: state}});
    }
    
    resetError(){
        this.setMsg(null);
        this.inputColor.set({username: "black", password: "black", name: 'black', surname: "black"});
    }

    checkFormError(): void {
        const fields = ['username', 'password', 'name', 'surname'] as const;
        const labels = {    username: "Логин",
                            password: "Пароль",
                            name: "Имя",
                            surname: "Фамилия",
                        };
        const inputs = {
                    "username": this.usernameInput,
                    "password": this.passwordInput,
                    "name": this.nameInput,
                    "surname": this.surnameInput,
                }
  

        for (const fieldName of fields) {
            const  field = this.form.controls[fieldName];
            if (field.errors==null) continue;

            this.inputColor.update((val) => {return {...val, [fieldName]: 'red'}});
            inputs[fieldName]()!.focus();

            switch (Object.keys(field.errors)[0]) {
                case 'required': this.setMsg('Введите '+ labels[fieldName].toLocaleLowerCase());
                    break;

                case 'minlength': 
                        if (fieldName == 'username') {
                            this.setMsg(labels[fieldName] + ': минимум 5 символа');
                        }
                        else if (fieldName == 'password') {
                            this.setMsg(labels[fieldName] + ': минимум 8 символа');
                        } else {
                            this.setMsg(labels[fieldName] + ': минимум 3 символа');
                        }
                    break;

                case 'maxlength': 
                        if (fieldName == 'username') {
                            this.setMsg(labels[fieldName] + ': максимум 12 символов');
                        }
                        else {
                            this.setMsg(labels[fieldName] + ': максимум 15 символов');
                        }
                    break;

                case 'usernamePattern': this.setMsg(labels[fieldName] + ': только латиницы, цифры и _ (без пробелов)');
                    break;

                case 'namePattern': this.setMsg(labels[fieldName] + ': только кирилица и _ (без пробелов)');
                    break;

                default:
                    console.error("Косяк валидации",Object.keys(field.errors)[0])
                    break;
            }
            break;
        }
    }

    toggleDialog(state:boolean){
        this.showDialog = state;
    }

    Auth(){
        const auth_data: Auth = this.form.getRawValue();
    
        this.setLoading(true);
        this.http.login(auth_data).then((data)=>{
                this.saveAuthData(data);
                this.goToUserPage();
            })
            .catch((err)=>{
                console.error(err); 
                this.setMsg(err.response.message || err.cause.message)
            })
            .finally(()=>{
                this.setLoading(false)
            })
    }

    goToUserPage(): void {
        this.router.navigate(['/user'])
    }
    
    saveAuthData({token, record} : {token:string, record: AuthRecord}): void{
        this.storage.save(token,record);
        browser.storage.local.set({"pocketbase_auth": JSON.stringify({token: token, record:record})})
    }
}  