import { inject } from "@angular/core"
import { ActivatedRouteSnapshot, CanActivateFn, Router } from "@angular/router"
import { LocalAuthStore } from "pocketbase";

export const AuthGuard = (route: ActivatedRouteSnapshot ) =>{
    const storage:LocalAuthStore = new LocalAuthStore();
    const role :string = route.data?.['role'];
    const isMentor = storage.record?.isMentor;
    const router = inject(Router);

    const url = {
        student: router.createUrlTree(['/student']),
        mentor: router.createUrlTree(['/mentor']),
        guest: router.createUrlTree(['/login'])
    }

    switch (role) {
        case 'guest':
            return !storage.isValid || (isMentor ? url['mentor'] : url['student']);
        case 'mentor':
            return !storage.isValid ? url['guest'] : isMentor ? true: url[role];
        
        case 'student':
            return !storage.isValid ? url['guest'] : !isMentor ? true: url[role];
    
        default:
            return url['guest'];
    }
}
