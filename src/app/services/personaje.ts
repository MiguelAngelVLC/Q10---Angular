import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class Personaje {

  private apiUrl = 'https://rickandmortyapi.com/api/character';  // Una variable privada que guarda la dirección de la API de Rick and Morty. Es privada para que nadie fuera de esta clase pueda modificar la URL. 

  constructor(private http: HttpClient) { }               // Angular le pasa una instancia de HttpClient al servicio para que pueda usarla bajo el nombre this.http. 

  getPersonajes(): Observable<any> {
    return this.http.get<any>(this.apiUrl);           // this.http.get para lanzar una petición a la URL. El método get devuelve un Observable, que es una forma de manejar datos asíncronos en Angular. El tipo de dato que se espera recibir es 'any', lo que significa que puede ser cualquier cosa. En este caso, se espera recibir un objeto JSON con la información de los personajes.
  }

}
