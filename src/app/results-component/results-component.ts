import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { InvestmentCalculatorService } from '../services/investment-calculator-service';

@Component({
  selector: 'app-results-component',
  imports: [CurrencyPipe],
  templateUrl: './results-component.html',
  styleUrl: './results-component.css',
})
export class ResultsComponent {
  investmentService = inject(InvestmentCalculatorService);

  // results = input<InvestmentResult[]>();
  results = computed(() => this.investmentService.resultsData());
}
