import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';



@Component({
    selector: 'tabs',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './tabs.component.html',
    styleUrls: ['./tabs.component.scss'],
    imports: [ ]
})
export class TabsComponent {

    labels = input<string[]>([]);
    values = input<string[]>([]);
    selected = signal<number>(0)
    
    tabSelected = output<string>(); 

    constructor(){
      effect( () => {      
        this.tabSelected.emit(this.values()[this.selected()])
      })
    }


    selectTab(i:number){
      this.selected.set(i)      
    }
 }  
