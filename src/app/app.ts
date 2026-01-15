import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header-component/header-component';
import { InputFormComponent } from './input-form-component/input-form-component';
import { ResultsComponent } from './results-component/results-component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, InputFormComponent, ResultsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('InvestmentCalculator');
}
