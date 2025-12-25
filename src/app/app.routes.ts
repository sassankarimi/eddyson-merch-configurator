import { Routes } from "@angular/router";
export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    loadComponent: () =>
      import("./home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "configurator",
    loadComponent: () =>
      import("./configurator/configurator.component").then(
        (m) => m.ConfiguratorComponent
      ),
  },
];
