import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, NgForm } from '@angular/forms'; 
import { of, throwError } from 'rxjs'; 
import { CorresponsalComponent } from './corresponsal.component';
import { CorresponsalService } from '../../services/corresponsal.service';
import { Corresponsal } from '../../models/corresponsal.model';
import { Ubigeo } from '../../models/ubigeo.model'; 

// --- DATOS DE PRUEBA MOCK CORREGIDOS ---

  const mockCorresponsales: Corresponsal[] = [
  { 
    id: 1, // ✅ Correcto: Es una propiedad de Corresponsal
    firstName: 'Luciana', 
    lastName: 'Ruiz', 
    documentType: 'DNI', 
    documentNumber: '12345678', 
    ubigeo: { code: '150101' } as Ubigeo, 
    state: 'A' 
  },
  { 
    id: 2, // ✅ Corrección aplicada: Debe ser la propiedad 'id'
    firstName: 'Juan', 
    lastName: 'Perez', 
    documentType: 'CE', 
    documentNumber: '987654321', 
    ubigeo: { code: '150102' } as Ubigeo, 
    state: 'I' 
  }
];

// --- MOCK DEL SERVICIO (Simula las llamadas HTTP) ---
const mockCorresponsalService = {
  listarTodos: jasmine.createSpy('listarTodos').and.returnValue(of(mockCorresponsales)),
  
  crear: jasmine.createSpy('crear').and.callFake((c: Corresponsal) => of({ ...c, id: 3, state: 'A', ubigeo: c.ubigeo })),
  
  actualizar: jasmine.createSpy('actualizar').and.returnValue(of(mockCorresponsales[0])),
  
  eliminarLogico: jasmine.createSpy('eliminarLogico').and.returnValue(of({ ...mockCorresponsales[0], state: 'I' })),
  
  restaurarLogico: jasmine.createSpy('restaurarLogico').and.returnValue(of({ ...mockCorresponsales[1], state: 'A' })),

  generarReportePdf: jasmine.createSpy('generarReportePdf').and.returnValue(of(new Blob(['pdf data'])))
};


describe('CorresponsalComponent', () => {
  let component: CorresponsalComponent;
  let fixture: ComponentFixture<CorresponsalComponent>;
  let service: CorresponsalService;
  let alertSpy: jasmine.Spy; 
  let confirmSpy: jasmine.Spy; 

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ 
        HttpClientTestingModule, 
        FormsModule,
        CorresponsalComponent 
      ],
      providers: [
        { provide: CorresponsalService, useValue: mockCorresponsalService }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorresponsalComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(CorresponsalService);
    
    alertSpy = spyOn(window, 'alert');
    confirmSpy = spyOn(window, 'confirm');
    
    fixture.detectChanges(); 
  });

  // --- PRUEBAS BÁSICAS DE INICIALIZACIÓN ---

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe cargar la lista de corresponsales al inicializar (ngOnInit)', () => {
    expect(service.listarTodos).toHaveBeenCalled();
    expect(component.corresponsales.length).toBe(2);
    // 🛑 CORRECCIÓN: Usar toBe(false) en lugar de toBeFalse()
    expect(component.cargando).toBe(false); 
  });
  
  it('debe manejar error al cargar corresponsales', () => {
    (service.listarTodos as jasmine.Spy).and.returnValue(throwError(() => new Error('API down')));
    
    component.ngOnInit();
    
    // 🛑 CORRECCIÓN: Usar toBe(false)
    expect(component.cargando).toBe(false); 
    expect(alertSpy).toHaveBeenCalledWith('Error al conectar con la API o al cargar datos. Revise la consola.');
  });

  // --- PRUEBAS DEL CRUD (CREATE) ---

  it('debe crear un nuevo corresponsal, recargar la lista y resetear el formulario', () => {
    const mockForm = { valid: true, resetForm: jasmine.createSpy('resetForm') } as unknown as NgForm;

    component.nuevoCorresponsal = { 
        firstName: 'Nuevo', 
        lastName: 'Test', 
        documentType: 'DNI',
        documentNumber: '10001000',
        ubigeo: { code: '100100' } as Ubigeo 
    };
    
    component.crearCorresponsal(mockForm);

    expect(service.crear).toHaveBeenCalledWith(component.nuevoCorresponsal);
    expect(service.listarTodos).toHaveBeenCalledTimes(2); 
    expect(mockForm.resetForm).toHaveBeenCalled();
    expect((component.nuevoCorresponsal.ubigeo as Ubigeo).code).toBe('');
  });
  
  it('no debe crear el corresponsal si el formulario es inválido', () => {
    const mockForm = { valid: false, resetForm: jasmine.createSpy('resetForm') } as unknown as NgForm;
    component.crearCorresponsal(mockForm);
    
    expect(service.crear).not.toHaveBeenCalled();
    expect(alertSpy).toHaveBeenCalledWith('Por favor, complete todos los campos obligatorios.');
  });
  
  // --- PRUEBAS DEL CRUD (UPDATE) ---

  it('debe iniciar la edición y crear una COPIA del objeto', () => {
    component.iniciarEdicion(mockCorresponsales[0]);
    expect(component.editandoCorresponsal).toEqual(mockCorresponsales[0]);
    expect(component.editandoCorresponsal).not.toBe(mockCorresponsales[0]); 
  });

  it('debe guardar la edición (actualizarEdicion) y recargar la lista', () => {
    component.editandoCorresponsal = { ...mockCorresponsales[0], firstName: 'Actualizado' };
    (service.listarTodos as jasmine.Spy).calls.reset(); 
    
    component.actualizarEdicion();

    expect(service.actualizar).toHaveBeenCalledWith(1, component.editandoCorresponsal);
    expect(service.listarTodos).toHaveBeenCalledTimes(1);
    expect(component.editandoCorresponsal).toBeNull(); 
    expect(alertSpy).toHaveBeenCalledWith('Corresponsal actualizado exitosamente.');
  });

  // --- PRUEBAS DEL CRUD LÓGICO (DELETE / RESTORE) ---

  it('debe eliminar lógicamente un corresponsal y recargar si se confirma', () => {
    confirmSpy.and.returnValue(true); 
    
    component.eliminar(1);

    expect(service.eliminarLogico).toHaveBeenCalledWith(1);
    expect(service.listarTodos).toHaveBeenCalledTimes(2); 
    expect(alertSpy).toHaveBeenCalledWith('Corresponsal eliminado lógicamente.');
  });

  it('debe restaurar lógicamente un corresponsal y recargar si se confirma', () => {
    confirmSpy.and.returnValue(true); 
    
    component.restaurar(2);

    expect(service.restaurarLogico).toHaveBeenCalledWith(2);
    expect(service.listarTodos).toHaveBeenCalledTimes(2); 
    expect(alertSpy).toHaveBeenCalledWith('Corresponsal restaurado.');
  });
  
  // --- PRUEBAS DEL REPORTE ---
  
  it('debe llamar al servicio para generar y descargar el reporte PDF', () => {
      spyOn(window.URL, 'createObjectURL').and.returnValue('mock-url');
      const mockLink = { 
          href: '', 
          download: '', 
          click: jasmine.createSpy('click') 
      } as unknown as HTMLAnchorElement;

      spyOn(document, 'createElement').and.returnValue(mockLink);
      spyOn(window.URL, 'revokeObjectURL');
      
      component.descargarReporte();
      
      expect(service.generarReportePdf).toHaveBeenCalled();
      expect(mockLink.download).toContain('reporte_corresponsales');
      expect(mockLink.click).toHaveBeenCalled();
      expect(window.URL.revokeObjectURL).toHaveBeenCalledWith('mock-url');
  });
});