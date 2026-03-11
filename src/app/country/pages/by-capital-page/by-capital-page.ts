import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { List } from "../../components/list/list";
import { SearchInput } from "../../components/search-input/search-input";
import { Country } from '../../services/country';
import { CountryMapped } from '../../interfaces/country.interface';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, List],
  templateUrl: './by-capital-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByCapitalPage {

  private countryService = inject(Country);

  readonly isLoading = signal(false);
  readonly isError = signal<string|null>('');
  readonly countries = signal<CountryMapped[]>([]);

  onSearch( query: string ){

    if( this.isLoading() ) return;

    this.isLoading.set(true);
    this.isError.set(null);
    this.countryService.searchByCapital( query )
        .subscribe( countries => {
          this.isLoading.set(false);
          this.countries.set( countries );


        } );
  }
}
