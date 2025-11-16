import{
    IsString,
    IsEmail,
    IsNumber,
    IsOptional,


} from "class-validator";

export class UpdateConstruccionDto {

    @IsString()
    @IsOptional()
    nombre_propietario: string;

    @IsString()
    @IsOptional()
    curp: string;

    @IsString()
    @IsOptional()
    rfc: string;

    @IsString()
    @IsOptional()
    direccion_pedido: string;

    @IsString()
    @IsOptional()
    uso_sueldo: string;

    @IsString()
    @IsOptional()
    superficie_terreno: string;
    
    @IsString()
    @IsOptional()
    superficie_construir: string;

    @IsString()
    @IsOptional()
    tiempo_obra: string;

    @IsNumber()
    @IsOptional()
    numero_niveles: number;

    @IsString()
    @IsOptional()
    arquitecto_responsable: string;

    @IsNumber()
    @IsOptional()
    numero_cedula_profesional: number;

    @IsString()
    @IsOptional()
    telefono_arquitecto: string;
    
    @IsEmail()
    @IsString()
    @IsOptional()
    correo: string;

    @IsString()
    @IsOptional()
    plano_aprobado: string;

    @IsString()
    @IsOptional()
    permiso_ambiental: string;

    @IsNumber()
    @IsOptional()
    avaluo_terreno: number;

    @IsString()
    @IsOptional()
    valor_construccion: string;

    @IsString()
    @IsOptional()
    firma_solicitante: string;

    @IsString()
    @IsOptional()
    firma_director_obra: string;

    @IsString()
    @IsOptional()
    fecha_aprobacion  : string;
    
    @IsString()
    @IsOptional()
    plano_terreno: string;
    
    @IsString()
    @IsOptional()
    croquis_construccion: string;
    
    @IsString()
    @IsOptional()
    foto_pedido: string;

    @IsString()
    @IsOptional()
    ine_propietario : string;

    @IsString()
    @IsOptional()
    comporobante_domicilio : string;

    @IsString()
    @IsOptional()
    foto_avance_obra: string;
    
    }
