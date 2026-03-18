import { Component, OnDestroy } from '@angular/core'; // <-- ¡Aquí faltaba OnDestroy!
import { Observable, Subscription } from 'rxjs';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  
  segundos: number = 0;
  private cronometroSub: Subscription | undefined;
  estaCorriendo: boolean = false;

  iniciarCronometro(){
    if (this.estaCorriendo) return;

    this.estaCorriendo = true;

    // CREAMOS EL OBSERVABLE (El motor del cronómetro)
    const timer$ = new Observable<number>((observer) => {
      let cuenta = this.segundos; 
      const interval = setInterval(() => {
        cuenta++;
        observer.next(cuenta); 
      }, 1000);
      
      return () => {
        clearInterval(interval);
        console.log('Cronómetro detenido físicamente');
      };
    });

    this.cronometroSub = timer$.subscribe({
      next: (valor) => {
        this.segundos = valor;
      }
    })
  }

  detenerCronometro() {
    this.cronometroSub?.unsubscribe(); // El observador deja de escuchar
    this.estaCorriendo = false;
  }

  reiniciar() {
    this.detenerCronometro();
    this.segundos = 0;
  }

  ngOnDestroy() {
    // Esta función se ejecuta sola cuando el componente se destruye
    this.detenerCronometro();
    console.log('Componente destruido y observador cerrado');
  }
}
