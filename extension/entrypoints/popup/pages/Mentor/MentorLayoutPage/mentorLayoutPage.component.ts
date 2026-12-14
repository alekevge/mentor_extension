import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FullScreenService } from '../../../services/fullScreen/fullscreen.provider';

@Component({
    selector: 'mentor-layout-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, ],
    host: { class: 'block p-4' },
    templateUrl: './mentorLayoutPage.component.html',
    styleUrls: ['./mentorLayoutPage.component.scss']
})
export class MentorLayoutPage { 
    fullScreenService = inject(FullScreenService);

    fullscreenOn(){
        console.log("fulscreen")
        browser.tabs.create({url: window.location.href})
        this.fullScreenService.isFullScreen
    }
}  