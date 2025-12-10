import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterTestingModule } from '@angular/router/testing'; // Necesario para RouterOutlet

describe('AppComponent', () => {
    
    // Configuración: Incluye AppComponent y todas sus dependencias (imports)
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            // Como AppComponent es Standalone, se importa a sí mismo.
            // RouterTestingModule se añade para simular el RouterOutlet que usas.
            imports: [AppComponent, RouterTestingModule],
        }).compileComponents();
    });

    // --- 1. Prueba de Creación ---
    
    it('should create the app', () => {
        // Verifica que el componente (la aplicación) se pueda instanciar correctamente.
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });
    
    // --- 2. Prueba de Contenido (Ajustada) ---
    // Esta prueba verifica que la estructura básica se renderice.
    
    it('should render the main content structure (router-outlet)', () => {
        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        
        // Verifica que exista la etiqueta que carga las rutas.
        // Las rutas cargan el Home, Corresponsal, Header y Footer (vía AppComponent imports)
        expect(compiled.querySelector('router-outlet')).not.toBeNull();
        
        // Opcional: Verifica que los componentes de layout estén presentes si se usan selectores
        // expect(compiled.querySelector('app-header')).not.toBeNull();
        // expect(compiled.querySelector('app-footer')).not.toBeNull();
    });
    
    // --- PRUEBAS DE TÍTULO ELIMINADAS ---
    // Se eliminan porque AppComponent en una app Standalone moderna no siempre
    // maneja la propiedad 'title' de la misma manera que antes, y tu componente
    // no tiene una propiedad 'title' definida por defecto.
});