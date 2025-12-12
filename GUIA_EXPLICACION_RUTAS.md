# 📚 Guía Completa: Rutas en Angular - Explicación para Exposición

## 🎯 Índice
1. [Configuración de Rutas con RouterModule](#1-configuración-de-rutas-con-routermodule)
2. [Rutas Hijas y Parámetros](#2-rutas-hijas-y-parámetros)
3. [Guards (CanActivate, CanDeactivate)](#3-guards-canactivate-candeactivate)
4. [Lazy Loading de Rutas](#4-lazy-loading-de-rutas)

---

## 1. Configuración de Rutas con RouterModule

### 📁 Archivo: `src/app/app.config.ts`

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding())
  ]
};
```

**¿Qué hace este archivo?**
- **`provideRouter(routes)`**: Configura el RouterModule de Angular con nuestras rutas
- **`withComponentInputBinding()`**: Permite recibir parámetros de ruta como inputs en los componentes
- Este es el punto de entrada donde Angular sabe qué rutas existen

### 📁 Archivo: `src/app/app.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { Perfil } from './pages/perfil';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  // Ruta por defecto: redirige a /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Ruta simple: muestra el componente Home
  { path: 'home', component: Home },

  // Ruta protegida: requiere AuthGuard
  { path: 'perfil', component: Perfil, canActivate: [AuthGuard] },

  // Ruta con lazy loading (se carga solo cuando se necesita)
  {
    path: 'cursos',
    loadChildren: () => import('./modules/cursos/cursos.routes')
      .then(m => m.cursosRoutes)
  },

  // Ruta comodín: cualquier ruta no encontrada redirige a home
  { path: '**', redirectTo: 'home' }
];
```

**Estructura de una ruta:**
```typescript
{
  path: 'ruta-url',           // URL que aparece en el navegador
  component: MiComponente,    // Componente que se muestra
  canActivate: [MiGuard],     // Guard que protege la ruta (opcional)
  canDeactivate: [MiGuard],   // Guard que previene salir (opcional)
  loadChildren: () => ...     // Para lazy loading (opcional)
}
```

**Flujo:**
1. Usuario navega a `/home`
2. Angular busca en `routes` la ruta `'home'`
3. Encuentra `{ path: 'home', component: Home }`
4. Carga y muestra el componente `Home`

---

## 2. Rutas Hijas y Parámetros

### 📁 Archivo: `src/app/modules/cursos/cursos.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { ListaCursos } from './pages/lista-cursos';
import { DetalleCurso } from './pages/detalle-curso';
import { NuevoCurso } from './pages/nuevo-curso';
import { PendingChangesGuard } from '../../guards/pending-changes-guard';

export const cursosRoutes: Routes = [
  // Cuando entras a /cursos, redirige a /cursos/lista
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  
  // Ruta hija: /cursos/lista
  { path: 'lista', component: ListaCursos },
  
  // Ruta hija con PARÁMETRO: /cursos/detalle/123
  // El :id es un parámetro dinámico
  { path: 'detalle/:id', component: DetalleCurso },
  
  // Ruta hija protegida con CanDeactivate
  { path: 'nuevo', component: NuevoCurso, canDeactivate: [PendingChangesGuard] }
];
```

**¿Qué son rutas hijas?**
- Son rutas que están dentro de otra ruta padre
- La ruta padre es `/cursos` (definida en `app.routes.ts`)
- Las rutas hijas son: `/cursos/lista`, `/cursos/detalle/:id`, `/cursos/nuevo`

**Jerarquía:**
```
/cursos (ruta padre - lazy loading)
  ├── /cursos/lista (ruta hija)
  ├── /cursos/detalle/:id (ruta hija con parámetro)
  └── /cursos/nuevo (ruta hija protegida)
```

### 📁 Archivo: `src/app/modules/cursos/pages/detalle-curso.ts`

**Cómo obtener parámetros de ruta:**

```typescript
import { ActivatedRoute } from '@angular/router';

export class DetalleCurso implements OnInit {
  curso: Curso | undefined;

  constructor(
    private route: ActivatedRoute,  // Inyectamos ActivatedRoute
    private cursosService: CursosService
  ) {}

  ngOnInit() {
    // Obtener el parámetro :id de la URL
    // Si la URL es /cursos/detalle/123, id será "123"
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    // Usar el id para buscar el curso
    this.curso = this.cursosService.getCursoById(id);
  }
}
```

**Explicación:**
- `ActivatedRoute`: Servicio que contiene información de la ruta actual
- `route.snapshot.paramMap.get('id')`: Obtiene el valor del parámetro `:id`
- Si la URL es `/cursos/detalle/5`, `id` será `"5"`

**Ejemplo de navegación:**
```typescript
// En el HTML o TypeScript
<a [routerLink]="['/cursos/detalle', curso.id]">Ver Detalles</a>
// Genera: /cursos/detalle/1, /cursos/detalle/2, etc.
```

---

## 3. Guards (CanActivate, CanDeactivate)

### 🔒 CanActivate - Proteger entrada a una ruta

**📁 Archivo: `src/app/guards/auth-guard.ts`**

```typescript
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,    // Servicio de autenticación
    private router: Router       // Para redirigir si no tiene permiso
  ) {}

  canActivate(): boolean {
    // Verificar si el usuario está logueado
    if (this.auth.estaLogueado()) {
      return true;  // ✅ Permitir acceso
    }

    // ❌ No tiene permiso
    alert('No tienes permiso para entrar');
    this.router.navigate(['/home']);  // Redirigir a home
    return false;  // Bloquear acceso
  }
}
```

**Uso en rutas:**
```typescript
// En app.routes.ts
{ 
  path: 'perfil', 
  component: Perfil, 
  canActivate: [AuthGuard]  // ← Guard aplicado aquí
}
```

**Flujo:**
1. Usuario intenta ir a `/perfil`
2. Angular ejecuta `AuthGuard.canActivate()`
3. Si retorna `true` → permite el acceso
4. Si retorna `false` → bloquea y redirige

### 🚪 CanDeactivate - Prevenir salir de una ruta

**📁 Archivo: `src/app/guards/pending-changes-guard.ts`**

```typescript
import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';

// Interface que deben implementar los componentes que usen este guard
export interface TieneCambiosPendientes {
  hayCambiosSinGuardar(): boolean;
}

@Injectable({ providedIn: 'root' })
export class PendingChangesGuard implements CanDeactivate<TieneCambiosPendientes> {

  canDeactivate(component: TieneCambiosPendientes): boolean {
    // Verificar si hay cambios sin guardar
    if (component.hayCambiosSinGuardar()) {
      // Preguntar al usuario si está seguro
      return confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?');
    }
    return true;  // ✅ Permitir salir
  }
}
```

**Uso en componente:**
```typescript
// En nuevo-curso.ts
export class NuevoCurso implements TieneCambiosPendientes {
  nombre = '';
  guardado = false;

  // Método requerido por la interface
  hayCambiosSinGuardar(): boolean {
    // Si hay texto pero no se guardó, hay cambios pendientes
    return !this.guardado && this.nombre.trim().length > 0;
  }
}
```

**Uso en rutas:**
```typescript
// En cursos.routes.ts
{ 
  path: 'nuevo', 
  component: NuevoCurso, 
  canDeactivate: [PendingChangesGuard]  // ← Guard aplicado aquí
}
```

**Flujo:**
1. Usuario está en `/cursos/nuevo` y escribe algo
2. Usuario intenta salir (navegar a otra página)
3. Angular ejecuta `PendingChangesGuard.canDeactivate()`
4. Si hay cambios sin guardar → muestra confirmación
5. Si el usuario confirma → permite salir
6. Si el usuario cancela → bloquea la salida

---

## 4. Lazy Loading de Rutas

### 📁 Archivo: `src/app/app.routes.ts`

```typescript
{
  path: 'cursos',
  // Lazy loading: carga el módulo SOLO cuando se necesita
  loadChildren: () => import('./modules/cursos/cursos.routes')
    .then(m => m.cursosRoutes)
}
```

**¿Qué es Lazy Loading?**
- En lugar de cargar TODOS los módulos al inicio, solo carga el que se necesita
- Mejora el rendimiento inicial de la aplicación
- El código del módulo se descarga solo cuando el usuario navega a esa ruta

**Flujo paso a paso:**

1. **Aplicación inicia:**
   ```
   ✅ Carga: app.routes.ts (rutas principales)
   ❌ NO carga: cursos.routes.ts (aún no se necesita)
   ```

2. **Usuario navega a `/cursos`:**
   ```
   Angular detecta: path: 'cursos' tiene loadChildren
   ↓
   Ejecuta: import('./modules/cursos/cursos.routes')
   ↓
   Descarga el archivo cursos.routes.ts desde el servidor
   ↓
   Ejecuta: .then(m => m.cursosRoutes)
   ↓
   Carga las rutas hijas: lista, detalle/:id, nuevo
   ```

3. **Resultado:**
   ```
   ✅ Ahora carga: cursos.routes.ts y sus componentes
   ✅ Muestra: /cursos/lista (redirección automática)
   ```

**Ventajas:**
- ⚡ **Rendimiento**: La app inicial es más rápida
- 📦 **Tamaño**: El bundle inicial es más pequeño
- 🎯 **Eficiencia**: Solo carga lo que el usuario necesita

**Comparación:**

**Sin Lazy Loading (Eager Loading):**
```typescript
// Todo se carga al inicio
import { CursosModule } from './modules/cursos/cursos-module';

export const routes: Routes = [
  { path: 'cursos', component: CursosModule }  // ❌ Carga todo siempre
];
```

**Con Lazy Loading:**
```typescript
// Solo se carga cuando se necesita
{
  path: 'cursos',
  loadChildren: () => import('./modules/cursos/cursos.routes')
    .then(m => m.cursosRoutes)  // ✅ Carga solo cuando se navega
}
```

---

## 🔄 Flujo Completo de Navegación

### Ejemplo: Usuario navega a `/cursos/detalle/5`

```
1. Usuario hace clic en enlace o escribe URL
   ↓
2. Angular busca en app.routes.ts
   Encuentra: { path: 'cursos', loadChildren: ... }
   ↓
3. Ejecuta lazy loading
   Descarga: cursos.routes.ts
   ↓
4. Busca en cursos.routes.ts
   Encuentra: { path: 'detalle/:id', component: DetalleCurso }
   ↓
5. Verifica guards (si hay)
   En este caso: no hay guards
   ↓
6. Carga componente DetalleCurso
   ↓
7. Ejecuta ngOnInit()
   Obtiene parámetro: route.snapshot.paramMap.get('id') = "5"
   ↓
8. Busca curso con id 5
   ↓
9. Muestra el componente con los datos
```

---

## 📝 Resumen para Exposición

### 1. RouterModule
- Se configura en `app.config.ts` con `provideRouter()`
- Define las rutas en `app.routes.ts`
- Cada ruta tiene: `path`, `component`, y opcionalmente `guards`

### 2. Rutas Hijas
- Se definen en archivos separados (ej: `cursos.routes.ts`)
- Se cargan como rutas hijas de una ruta padre
- Permiten organizar rutas por módulos

### 3. Parámetros
- Se definen con `:nombre` en el path (ej: `detalle/:id`)
- Se obtienen con `ActivatedRoute.snapshot.paramMap.get('nombre')`
- Permiten pasar datos dinámicos en la URL

### 4. Guards
- **CanActivate**: Protege la entrada (verifica permisos antes de entrar)
- **CanDeactivate**: Protege la salida (previene perder datos al salir)
- Se implementan como clases que implementan las interfaces correspondientes

### 5. Lazy Loading
- Se usa `loadChildren` en lugar de `component`
- Carga el módulo solo cuando se navega a esa ruta
- Mejora el rendimiento inicial de la aplicación

---

## 🎓 Puntos Clave para Explicar

1. **RouterModule** = Sistema de navegación de Angular
2. **Rutas hijas** = Organización jerárquica de rutas
3. **Parámetros** = Datos dinámicos en la URL
4. **Guards** = Seguridad y validación de rutas
5. **Lazy Loading** = Optimización de carga de módulos

¡Éxito en tu exposición! 🚀

