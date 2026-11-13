import { inject } from "@angular/core"
import { ActivatedRouteSnapshot, Router } from "@angular/router"
import { LocalAuthStore } from "pocketbase";

export const AuthGuard = (route: ActivatedRouteSnapshot ) =>{
    const storage:LocalAuthStore = new LocalAuthStore();
    const requiresAuth = route.data?.['requiresAuth'];
    if (requiresAuth) {
        if (storage.isValid){
            return true
        } 
        else {
            return inject(Router).createUrlTree(['/login'])
        }    
    } else
    { 
        if (storage.isValid){
            const isMentor = storage.record?.isMentor;
            if (isMentor) return inject(Router).createUrlTree(['/mentor']) 
            return inject(Router).createUrlTree(['/user'])
        }
        else {
            return true
        }
    }
}
