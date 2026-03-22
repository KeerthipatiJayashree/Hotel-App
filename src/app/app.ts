import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeModule } from './home/home-module';
import {Home} from './home/home';
import { ReservationModule } from './reservation/reservation-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HomeModule,Home,ReservationModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Hotel-App';
}
