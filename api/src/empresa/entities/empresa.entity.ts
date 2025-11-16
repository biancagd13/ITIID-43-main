import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Empresa {
    @PrimaryGeneratedColumn()
    id_empresa: number;
    
    @Column()
    razon_social: string;

    @Column()
    rfc: string;

    @Column()
    fecha_constitucion: string;

    @Column()
    representante_legal: string;

    @Column()
    curp: string;
    
    @Column()
    domicilio_fiscal: string;

    @Column()
    telefono: string;
    
    @Column()
    correo_contanco: string;

    @Column()
    actividad_economica: string;

    @Column()
    capital_social: string;

    @Column()
    numero_empleados: number;

    @Column()
    banco_principal: string;

    @Column()
    sitio_web: string;

    @Column()
    regimen_fiscal: string;

    @Column()
    nombre_notario  : string;

    //imagenes
    
    @Column()
    acta_constitutiva: string;
    
    @Column()
    rfc_empresa: string;
    
    @Column()
    identificacion_representante: string;

    @Column()
    comprobante_domicilio_fiscal : string;

    @Column()
    poder_notarial : string;

    @Column()
    logo_corporativo: string;
    
    }
