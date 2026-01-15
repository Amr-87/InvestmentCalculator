import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentCalculatorService } from '../services/investment-calculator-service';

@Component({
  selector: 'app-input-form-component',
  imports: [FormsModule],
  templateUrl: './input-form-component.html',
  styleUrl: './input-form-component.css',
})
export class InputFormComponent {
  // calculate = output<InvestmentInput>();

  investmentService = inject(InvestmentCalculatorService);

  initialInvestment = signal(0);
  annualInvestment = signal(0);
  expectedReturn = signal(7);
  duration = signal(8);

  onSubmit() {
    this.investmentService.calculateInvestmentResults({
      initialInvestment: this.initialInvestment(),
      annualInvestment: this.annualInvestment(),
      expectedReturn: this.expectedReturn(),
      duration: this.duration(),
    });
    // this.calculate.emit({
    //   initialInvestment: this.initialInvestment(),
    //   annualInvestment: this.annualInvestment(),
    //   expectedReturn: this.expectedReturn(),
    //   duration: this.duration(),
    // });
  }
}
