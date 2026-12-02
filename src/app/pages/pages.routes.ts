import { Route } from "@angular/router";
import { UsersComponent } from "./users/users.component";
import { ProjectsComponent } from "./projects/projects.component";
import { AdminGuard } from "@core/guard/admin.guard";

export const PAGES_ROUTE: Route[] = [
  {
    path: "users",
    component: UsersComponent,
    canActivate: [AdminGuard]
  },
  {
    // Administrador: gestiona sus proyectos. Usuario: consulta los proyectos en los que participa.
    path: "projects",
    component: ProjectsComponent
  },
]
