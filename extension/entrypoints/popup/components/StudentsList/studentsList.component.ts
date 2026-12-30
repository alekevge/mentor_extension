import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  DialogRoot, DialogContent, DialogTrigger, DialogHeader, DialogTitle,
  DialogFooter, DialogClose, InputComponent, Button, ButtonLoadingState, DialogService,
  DataTable,
  DataTableColumn
} from '../../components/lib/components';
import { PocketBaseService } from '../../services/Auth/auth.provider';
import { ChangeDetectionStrategy, Component, computed, inject, Signal, signal, ViewChild } from '@angular/core';
import { CUSTOM_OUTLINE } from '../lib/components/button/custom';
import { TXT_CLASS } from '../../general/consts';
import { StudentGroup, User } from '../../services/Auth/auth.interface';
import { Router } from '@angular/router';
import { ErrorMsgsService } from '../../services/errorMsgs/errorMsgs.provider';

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
    DataTable
  ],
})
export class StudentsList {
  @ViewChild(DataTable) private table!: DataTable<User>;
  private http = inject(PocketBaseService);
  private dialogService = inject(DialogService);
  private router = inject(Router);
  private errService = inject(ErrorMsgsService)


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
  protected selectedRows :User[] = [];
  protected targetGroup: string = '';
  
  protected loadingState = signal<ButtonLoadingState>({
    loading: false,
    loadingText: 'Подождите...',
    disableOnLoading: true,
  });


  columns = signal<DataTableColumn<User>[]>([
    {
      key: 'name',
      label: 'Имя',
      type: 'string',
      sortable: true,
      width: '80px',
    },
  
     {
      key: 'surname',
      label: 'Фамилия',
      type: 'string',
      sortable: true,
      width: '80px',
    },
   {
    key: 'actions',
    label: 'Профиль',
    type: 'string',
    width: '90px',
    sortable: false,
    filterable: false,
    searchable: false,
    actions: [
      {label:'👁',
        title: 'Просмотр',
        class: "",
        handler:(row)=> this.openProfile(row.id),
        }
    ],
  },
  
  
  
  ])
  constructor(){
    this.loadData();
  }

  loadData(){
    if (this.table) this.table.clearSelection();
    this.loadStudentGroups();
    this.loadStudents();
  }


  loadStudentGroups(){
    this.http.getStudentGroups().then((data)=>{ this.setStudentGroups(data)})
                                .catch((err)=>{ 
                                                this.errService.showError(err);
                                              })
                                .finally(()=>{})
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
             .then((data)=>{debugger ;this.addStudentGroup(data);


              this.dialogService.close('group-dialog')
             })
             .catch((err)=>{
                                 this.errService.showError(err);
                            })
  }

  loadStudents(){
    this.http.getStudents().then((data)=>{this.setStudents(data)})
                           .catch((err)=>{
                                               this.errService.showError(err);
                                          });
  }

  setStudents(data){
    this.students.set(data);
  }

  selectGroup(group_id:string){
    this.selectedGroup.set(group_id);
  }

  moveToGroup(){
    this.http.setStudentsGroup({ids: this.selectedRows.map((x)=>x.id), group: this.targetGroup})
             .then((data)=>{ console.log("data",data); 
                                this.loadData()})
             .catch((err)=>{ 
                              this.errService.showError(err);
                            })


  }
  selectTargetGroup (group_id: string){
    this.targetGroup = group_id
  }

  select (event){
    this.selectedRows = event;
  }


  openProfile(id:string){
    browser.tabs.create({url: window.location.href+'/student_profile/'+id})
  }
}