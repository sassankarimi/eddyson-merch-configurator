import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

/**
 * Einfache Startseite der Anwendung. Sie begrüßt den Nutzer und bietet einen
 * Button, um den Konfigurator zu starten. Die Komponente ist standalone
 * implementiert und kann daher lazy geladen werden.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {}