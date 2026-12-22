import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
// ...
import {
  DialogRoot, DialogContent, DialogTrigger, DialogHeader, DialogTitle,
  DialogFooter, DialogClose, InputComponent, Button, ButtonLoadingState, DialogService
} from '../../components/lib/components';
import { PocketBaseService } from '../../services/Auth/auth.provider';
import { ChangeDetectionStrategy, Component, computed, inject, Signal, signal } from '@angular/core';
import { CUSTOM_OUTLINE } from '../lib/components/button/custom';
import { TXT_CLASS } from '../../general/consts';
import { StudentGroup, User } from '../../services/Auth/auth.interface';

@Component({
  selector: 'students-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './studentsList.component.html',
  styleUrls: ['./studentsList.component.scss'],
  imports: [
    ReactiveFormsModule,
    InputComponent,
    Button,
    DialogRoot,
    DialogContent,
    DialogTrigger,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
  ],
})
export class StudentsList {
  private http = inject(PocketBaseService);
  private dialogService = inject(DialogService);

  protected form = new FormGroup({
    groupname: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)],
    }),
  });

  protected btn_class = CUSTOM_OUTLINE;
  protected txt_class = TXT_CLASS;
  protected studentsGroups = signal<StudentGroup[]>([]);
  protected students = signal<User[]>([]);
  protected selectedGroup = signal<string>("")
  protected filtredStudents : Signal<User[]> = computed(() => 
  { 
    return this.students().filter((user)=>{return this.selectedGroup() == user.group}) 
  });

  protected loadingState = signal<ButtonLoadingState>({
    loading: false,
    loadingText: 'Подождите...',
    disableOnLoading: true,
  });

  constructor(){
    this.loadStudentGroups();
    this.loadStudents();
  }

  loadStudentGroups(){
    this.http.getStudentGroups().then((data)=>{ this.setStudentGroups(data)})
                                .catch((err)=>{ this.showError(err)})
                                .finally(()=>{})
  }


  showError(err){
    console.error("err",err)
  }


  setStudentGroups(data: StudentGroup[]){
    this.studentsGroups.set(data);
  }

  addStudentGroup(el: StudentGroup){
    this.studentsGroups.update((list) => [...list,el])
  }

  protected async createGroup(): Promise<void> {
    if (this.form.invalid) {

      return;
    }
    this.http.createStudentGroup(this.form.getRawValue().groupname)
             .then((data)=>{debugger ;this.addStudentGroup(data)})
             .catch((err)=>{this.showError(err)})
  }

  loadStudents(){
    this.http.getStudents().then((data)=>{this.setStudents(data)})
                           .catch((err)=>{this.showError(err)})
  }

  setStudents(data){
    this.students.set(data);
  }

  selectGroup(group_id){
    this.selectedGroup.set(group_id)
  }
}