import { Routes,RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { Home } from './home/home';
import { ReservationForm } from './reservation-form/reservation-form';
import { ReservationList } from './reservation-list/reservation-list';


export const routes: Routes = [
    {path:"",component:Home},
    {path:"list",component:ReservationList},
    {path:"new",component:ReservationForm}
];

// @NgModule({
//     imports:[RouterModule.forRoot(routes)],
//     exports:[RouterModule]
// })

// export class AppRoutingModule{
    
// }
