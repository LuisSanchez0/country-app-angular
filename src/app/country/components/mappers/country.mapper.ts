import type { CountryMapped } from '../../interfaces/country.interface';
import type { RESTCountry } from '../../interfaces/rest-countries.interfaces';

export class CountryMapper {

  static mapRestCountryToCountry ( country: RESTCountry ): CountryMapped {
    return {
      cca2: country.cca2,
      flag: country.flags.png,
      flagSvg: country.flags.svg,
      name: country.translations['spa'].common ?? 'No Spanish Name',
      capital: country.capital.join(', separator'),
      population: country.population
    }
  }

  static mapRestCountriesToCountries ( countries: RESTCountry[] ): CountryMapped[] {
    return countries.map( CountryMapper.mapRestCountryToCountry );
  }

}
