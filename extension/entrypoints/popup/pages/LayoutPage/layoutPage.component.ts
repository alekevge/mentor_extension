import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FullScreenService } from '../../services/fullScreen/fullscreen.provider';
import { TabsComponent } from '../../components/Tabs/tabs.component';

@Component({
    selector: 'layout-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, TabsComponent ],
    host: { class: 'block p-4' },
    templateUrl: './layoutPage.component.html',
    styleUrls: ['./layoutPage.component.scss']
})
export class LayoutPage { 
    fullScreenService = inject(FullScreenService);
    private router = inject(Router);
    tabs = {
        "login":"Войти",
        "registration": "Создать пользователя"
    }

    tabLabels = Object.values(this.tabs);
    tabValues = Object.keys(this.tabs);



    fullscreenOn(){
        debugger
        console.log("fulscreen")
        browser.tabs.create({url: window.location.href})
        this.fullScreenService.isFullScreen
    }

    selectTab(tab:string){
        this.router.navigate(['/'+tab])
    }
}  