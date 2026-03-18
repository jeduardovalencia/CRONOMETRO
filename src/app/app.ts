import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CronometroService } from './cronometro.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  valorCronometro = 3;
  estado = 'Listo';

  private cronometroSub?: Subscription;
  private obs1Sub?: Subscription;
  private obs2Sub?: Subscription;
  private obs2Timer?: ReturnType<typeof setTimeout>;

  emisionesObs1: number[] = [];
  emisionesObs2: number[] = [];

  constructor(private cronometroService: CronometroService) {}

  empezar(): void {
    this.detenerCronometro();

    this.valorCronometro = 3;
    this.estado = 'Ejecutando';

    this.cronometroSub = this.cronometroService
      .crearCuentaRegresiva(3)
      .subscribe({
        next: (valor) => {
          this.valorCronometro = valor;
        },
        error: () => {
          this.estado = 'Error';
        },
        complete: () => {
          this.estado = 'Completado';
        }
      });
  }

  reiniciar(): void {
    this.detenerCronometro();
    this.valorCronometro = 3;
    this.estado = 'Reiniciado';
  }

  demostrarObservableFrio(): void {
    this.limpiarDemo();

    this.emisionesObs1 = [];
    this.emisionesObs2 = [];

    const observableFrio$ = this.cronometroService.crearCuentaRegresiva(5);

    this.obs1Sub = observableFrio$.subscribe({
      next: (valor) => {
        this.emisionesObs1 = [...this.emisionesObs1, valor];
      }
    });

    this.obs2Timer = setTimeout(() => {
      this.obs2Sub = observableFrio$.subscribe({
        next: (valor) => {
          this.emisionesObs2 = [...this.emisionesObs2, valor];
        }
      });
    }, 2000);
  }

  private detenerCronometro(): void {
    this.cronometroSub?.unsubscribe();
  }

  private limpiarDemo(): void {
    this.obs1Sub?.unsubscribe();
    this.obs2Sub?.unsubscribe();

    if (this.obs2Timer) {
      clearTimeout(this.obs2Timer);
    }
  }

  ngOnDestroy(): void {
    this.detenerCronometro();
    this.limpiarDemo();
  }
}