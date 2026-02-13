import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Personaje } from './services/personaje';
import { Post } from './services/post';

import { FormsModule } from '@angular/forms';   // Importa FormsModule para usar [(ngModel)] en el template, lo que permite la vinculación bidireccional de datos entre el formulario y las variables del componente.

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {      //  Implementa la interfaz OnInit, lo que significa que tiene un método ngOnInit que se ejecutará cuando el componente se inicialice. 
    
// PRIMER EJERCICIO:
  
  personajes: any[] = [];  // Una propiedad llamada personajes que es un array de cualquier tipo. Se inicializa como un array vacío. Esta propiedad se usará para almacenar la información de los personajes que se obtenga de la API.
  error: string = '';     // Una propiedad llamada error que es una cadena de texto. Se inicializa como una cadena vacía. Esta propiedad se usará para almacenar un mensaje de error en caso de que la solicitud a la API falle.

  constructor(
    private personaje: Personaje,   // El constructor del componente recibe una instancia del servicio Personaje a través de la inyección de dependencias de Angular. Esto permite que el componente use el servicio para obtener los datos de los personajes.
    private postService: Post       // También se inyecta el servicio Post para poder usarlo en el segundo ejercicio, que es crear un nuevo post a través de la API. EJERCICIO 2.  
  ) { }  

  ngOnInit(): void {                               // El método ngOnInit se ejecuta cuando el componente se inicializa. Aquí es donde se llama al servicio para obtener los personajes. Es el método que se ejecuta automáticamente cuando el componente "nace". Es el lugar ideal para traer datos de una base de datos o API. 
    this.personaje.getPersonajes().subscribe({     // Llama al método getPersonajes del servicio Personaje, que devuelve un Observable. Se suscribe a ese Observable para manejar la respuesta cuando llegue.  Como es una operación asíncrona, usas .subscribe() para "quedarte escuchando" hasta que los datos lleguen. 
      next: (data) => {  
      this.personajes = data.results.slice(0, 5);  // Cuando llega la respuesta, se asigna la propiedad personajes al array de resultados que viene en la respuesta. Esto actualizará la vista con la información de los personajes. Gracias a .slice(0, 5), guarda solo los primeros 5 personajes en tu variable local para mostrarlos en la pantalla. 
      },
      error: () => {
        this.error = "No se pudieron cargar los personajes.";  // Si ocurre un error al obtener los personajes, se asigna un mensaje de error a una variable local llamada error. Esto se puede usar para mostrar un mensaje de error en la interfaz de usuario.
      }
    });
  } 


// SEGUNDO EJERCICIO:

  title = '';
  body = '';
  userId = 1;

  respuesta: any = null;

  crearPost() {                       // Esta función se ejecuta cuando el usuario hace clic en un botón de "Enviar" o "Guardar" en la interfaz.
    const nuevoPost = {               // Crea una constante llamada nuevoPost. Se usa { para empezar a definir un objeto, que es la estructura de datos que la API espera recibir.
      title: this.title,              // Crea una propiedad llamada title. Le asigna el valor de this.title, que es una variable del componente que usualmente está vinculada (vía [(ngModel)]) a lo que el usuario escribió en un campo de texto.
      body: this.body,
      userId: this.userId
    };

    this.postService.crearPost(nuevoPost).subscribe(res => {
      this.respuesta = res;
      console.log('Respuesta del servidor:', res);
    });
  }

}
