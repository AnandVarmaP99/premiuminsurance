import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Premiumdetails } from '../models/premiumdetails';
import { PremiumdetserviceService } from '../services/premiumdetservice.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-addpremiumcustomer',
  imports: [CommonModule,FormsModule],
  templateUrl: './addpremiumcustomer.component.html',
  styleUrl: './addpremiumcustomer.component.css',
})
export class AddpremiumcustomerComponent {
  details!:Premiumdetails;
  premiumDetailsService =inject(PremiumdetserviceService);
  premiumaddedList!: Premiumdetails[];
  subscriptions:Subscription[];
  factor:number;


  constructor()
  {
    this.details=new Premiumdetails();
    this.subscriptions = [];
    this.factor=0;

  }

  ngOnInit(): void {
    this.loadPremiumsAdded();
  }
  
  saveCustomer(f:NgForm)
  {
    if(f.valid)
    {
       this.premiumDetailsService.addPremiumCustomer(this.details).subscribe({
        next:(res)=>{
          this.loadPremiumsAdded();
        },
        error: (err) => {
          console.log('Error', err);
        },
        complete: () => {
          console.log('End of execution');
        }
      })
      f.resetForm();
    }
  }
  private loadPremiumsAdded()
  {
    this.subscriptions.push(
      this.premiumDetailsService.getAddedPremiums().subscribe({
      next: (resp) => {
        this.premiumaddedList = resp;
      },
      complete: () => {
        console.log("Premium customers list as loaded");
      }
    })
    )
  }

}
