import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { CountryMapped } from '../interfaces/country.interface';
import { CountryMapper } from '../components/mappers/country.mapper';


const API_URL = 'https://restcountries.com/v3.1';
@Injectable({
  providedIn: 'root'
})
export class Country {

  private http = inject(HttpClient);

  searchByCapital( query: string): Observable< CountryMapped[]> {
    query = query.trim().toLocaleLowerCase();
    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${ query }`)
                      .pipe(
                        map( CountryMapper.mapRestCountriesToCountries )
                      );
  }

}
