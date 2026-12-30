import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FullScreenService } from './services/fullScreen/fullscreen.provider';
import { ErrorPage } from './pages/ErrorPage/errorPage.component';

@Component({
    selector: 'app-root',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet, ErrorPage],
    host: { class: 'block p-4',  '[class.popup]':' !fullScreenService.isFullScreen()' },
    template: `                                                                         
                <router-outlet></router-outlet>   
                <error-page></error-page>
    `,
})
export class App {
   fullScreenService = inject(FullScreenService);
 }  