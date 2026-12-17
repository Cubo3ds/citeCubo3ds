import { Component } from '@angular/core';

@Component({
  selector: 'site-navbar-cv',
  standalone: true,
  templateUrl: './navbar-cv.component.html'
})
export class NavbarCvComponent {
  irASeccion(id: string): void {
    const elemento = document.getElementById(id);
    if (elemento) {
      // offset para que el navbar fijo no tape el título de la tarjeta
      const yOffset = -80; 
      const y = elemento.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }
}
