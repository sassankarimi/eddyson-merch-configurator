/*
 * Dies ist die Test-Bootstrap-Datei für Jasmine/Karma. Sie initialisiert die
 * Angular Testumgebung und lädt alle Spec-Dateien.
 */
import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

// Initialisiere die Angular Testumgebung.
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting(),
);

// Suche nach allen Testspezifikationsdateien und lade sie.
const context = (require as any).context('./', true, /\.spec\.ts$/);
context.keys().forEach(context);