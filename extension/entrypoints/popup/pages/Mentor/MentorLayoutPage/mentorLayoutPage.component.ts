import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FullScreenService } from '../../../services/fullScreen/fullscreen.provider';
import { TabsComponent } from '../../../../../entrypoints/popup/components/Tabs/tabs.component';

@Component({
    selector: 'mentor-layout-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, TabsComponent ],
    host: { class: 'block p-4' },
    templateUrl: './mentorLayoutPage.component.html',
    styleUrls: ['./mentorLayoutPage.component.scss']
})
export class MentorLayoutPage { 
    fullScreenService = inject(FullScreenService);
  
    tabs = {
        "students": "Студенты",
        "groups":"Группы",
        "tasks":"Задания"
    }

    tabLabels = Object.values(this.tabs);
    tabValues = Object.keys(this.tabs);

    fullscreenOn(){
        console.log("fulscreen")
        browser.tabs.create({url: window.location.href})
        this.fullScreenService.isFullScreen
    }

    selectTab(data:any){
        console.log("select tab",data)
    }
}  