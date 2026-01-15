import { Injectable, signal } from '@angular/core';
import { InvestmentInput } from '../input-form-component/investment-input.model';
import { InvestmentResult } from '../results-component/investment-result.model';

@Injectable({
  providedIn: 'root',
})
export class InvestmentCalculatorService {
  resultsData = signal<InvestmentResult[] | undefined>(undefined);

  calculateInvestmentResults($event: InvestmentInput) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } =
      $event;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - initialInvestment - annualInvestment * year;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }

    this.resultsData.set(annualData);
  }
}
