import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountryMapped } from '../../interfaces/country.interface';

@Component({
  selector: 'country-list',
  imports: [],
  templateUrl: './list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class List {
  countries = input.required<CountryMapped[]>();
}
