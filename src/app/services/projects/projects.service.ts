import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { URL_SERVICIOS } from '@core/models/config';
import { Observable } from 'rxjs';

// Servicio que centraliza todas las peticiones HTTP del módulo de proyectos.
// Los componentes nunca llaman al backend directamente: siempre pasan por aquí.
// El token JWT lo agrega automáticamente el JwtInterceptor.
@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  urlBaseServices: string = URL_SERVICIOS;

  constructor(private readonly http: HttpClient) { }

  // ---------------------------------------------------------------------------
  // CRUD de proyectos
  // ---------------------------------------------------------------------------

  // Crea un proyecto. El backend asigna como responsable al administrador del token.
  createProject(projectData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/create`;
    return this.http.post<any>(endpoint, projectData);
  }

  // Proyectos que administra el usuario autenticado (solo rol Administrador).
  getAllProjectsByAdministrator(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects`;
    return this.http.get<any>(endpoint);
  }

  // Proyectos en los que participa el usuario autenticado (cualquier rol).
  getMyProjects(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/mine`;
    return this.http.get<any>(endpoint);
  }

  // Detalle de un proyecto con su administrador y sus usuarios asignados.
  getProjectById(projectId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/${projectId}`;
    return this.http.get<any>(endpoint);
  }

  updateProject(projectId: number, projectData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/update/${projectId}`;
    return this.http.put<any>(endpoint, projectData);
  }

  deleteProject(projectId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/delete/${projectId}`;
    return this.http.delete<any>(endpoint);
  }

  // ---------------------------------------------------------------------------
  // Usuarios asignados a un proyecto
  // ---------------------------------------------------------------------------

  // Asigna uno o varios usuarios. usuarioIds: [1, 2, 3]
  assignUsersToProject(projectId: number, usuarioIds: number[]): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/${projectId}/usuarios`;
    return this.http.post<any>(endpoint, { usuario_ids: usuarioIds });
  }

  removeUserFromProject(projectId: number, usuarioId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/v1/projects/${projectId}/usuarios/${usuarioId}`;
    return this.http.delete<any>(endpoint);
  }

}
