import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Post {
  
  private url = 'https://jsonplaceholder.typicode.com/posts'; 

  constructor (private http: HttpClient) { }   // Le pides a Angular que te entregue una instancia de HttpClient (la herramienta para hacer peticiones web) y la guardas automáticamente en la variable this.http para usarla en el resto de la clase.

  crearPost(post: any): Observable<any> {      // Define un método que recibe un objeto (post) y promete devolver algo en el futuro. El tipo Observable es como una "suscripción" a un flujo de datos que llegará cuando la API responda. Es una forma de manejar operaciones asíncronas, como las peticiones web, sin bloquear el resto del código.
    return this.http.post(this.url, post);     // Utiliza el método post del cliente HTTP. Envía los datos al servidor (this.url) y retorna el Observable.
  }
}