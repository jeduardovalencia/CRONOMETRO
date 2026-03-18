import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CronometroService {

  crearCuentaRegresiva(inicio: number = 3): Observable<number> {
    return new Observable<number>((observer) => {
      let contador = inicio;

      observer.next(contador);

      const intervalId = setInterval(() => {
        contador--;
        observer.next(contador);

        if (contador === 0) {
          observer.complete();
          clearInterval(intervalId);
        }
      }, 1000);

      return () => {
        clearInterval(intervalId);
      };
    });
  }
}