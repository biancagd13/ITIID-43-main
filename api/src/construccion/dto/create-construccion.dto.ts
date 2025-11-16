import {
    IsString,
    IsEmail,
    IsNumber
} from "class-validator";

export class CreateConstruccionDto {
    
    @IsString()
    nombre_propietario: string;

    @IsString()
    curp: string;

    @IsString()
    rfc: string;

    @IsString()
    direccion_pedido: string;

    @IsString()
    uso_sueldo: string;

    @IsString()
    superficie_terreno: string;
    
    @IsString()
    superficie_construir: string;

    @IsString()
    tiempo_obra: string;

    @IsNumber()
    numero_niveles: number;

    @IsString()
    arquitecto_responsable: string;

    @IsNumber()
    numero_cedula_profesional: number;

    @IsString()
    telefono_arquitecto: string;
    
    @IsEmail()
    @IsString()
    correo: string;

    @IsString()
    plano_aprobado: string;

    @IsString()
    permiso_ambiental: string;

    @IsNumber()
    avaluo_terreno: number;

    @IsString()
    valor_construccion: string;

    @IsString()
    firma_solicitante: string;

    @IsString()
    firma_director_obra: string;

    @IsString()
    fecha_aprobacion  : string;
    
    @IsString()
    plano_terreno: string;
    
    @IsString()
    croquis_construccion: string;
    
    @IsString()
    foto_pedido: string;

    @IsString()
    ine_propietario : string;

    @IsString()
    comporobante_domicilio : string;

    @IsString()
    foto_avance_obra: string;
    
    }
