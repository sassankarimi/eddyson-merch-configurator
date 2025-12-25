import { enableProdMode, importProvidersFrom } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { provideHttpClient } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";

import { AppComponent } from "./app/app.component";
import { routes } from "./app/app.routes";

// Bootstrap der Anwendung mit den notwendigen Providern. Der Router wird über
// die Routen aus `app.routes.ts` bereitgestellt, ebenso der HttpClient und
// Animationssupport.
bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient(), provideAnimations()],
}).catch((err) => console.error(err));
