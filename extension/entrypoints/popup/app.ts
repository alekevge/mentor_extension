import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FullScreenService } from './services/fullScreen/fullscreen.provider';

@Component({
    selector: 'app-root',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet],
    host: { class: 'block p-4',  '[class.popup]':' !fullScreenService.isFullScreen()' },
    template: `                                                                         
                <router-outlet></router-outlet>   
                <error-page></error-page>
    `,
})
export class App {
   fullScreenService = inject(FullScreenService);
 }  