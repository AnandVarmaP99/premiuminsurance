import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddpremiumcustomerComponent } from "./addpremiumcustomer/addpremiumcustomer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AddpremiumcustomerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'premiuminsurance';
}
