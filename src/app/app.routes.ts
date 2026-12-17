import { Routes } from '@angular/router';


import { CvComponent } from './pages/cvCubo3ds/cv/cv.component';
import { GalleryFamiliComponent } from './pages/gallery-famili/gallery-famili.component';


export const routes: Routes = [
    {
        path:'cv',
        component:CvComponent,
    },
    {
        path:'galleryFamily',
        component:GalleryFamiliComponent
    },
    {
        path:'**',
        redirectTo:'cv'
    }
];
