import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Construccion {

    @PrimaryGeneratedColumn()
    id_construccion: number;

    @Column()
    nombre_propietario: string;

    @Column()
    curp: string;

    @Column()
    rfc: string;

    @Column()
    direccion_pedido: string;

    @Column()
    uso_sueldo: string;

    @Column()
    superficie_terreno: string;
    
    @Column()
    superficie_construir: string;

    @Column()
    tiempo_obra: string;

    @Column()
    numero_niveles: number;

    @Column()
    arquitecto_responsable: string;

    @Column()
    numero_cedula_profesional: number;

    @Column()
    telefono_arquitecto: string;
    
    @Column()
    correo: string;

    @Column()
    plano_aprobado: string;

    @Column()
    permiso_ambiental: string;

    @Column()
    avaluo_terreno: number;

    @Column()
    valor_construccion: string;

    @Column()
    firma_solicitante: string;

    @Column()
    firma_director_obra: string;

    @Column()
    fecha_aprobacion  : string;
    
    @Column()
    plano_terreno: string;
    
    @Column()
    croquis_construccion: string;
    
    @Column()
    foto_pedido: string;

    @Column()
    ine_propietario : string;

    @Column()
    comporobante_domicilio : string;

    @Column()
    foto_avance_obra: string;
    
}