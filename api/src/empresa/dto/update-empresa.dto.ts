import{
    IsString,
    IsEmail,
    IsOptional,
    IsNumber
} from "class-validator";

export class UpdateEmpresaDto {

    @IsString()
    @IsOptional()
    razon_social: string;

    @IsString()
    @IsOptional()
    rfc: string;

    @IsString()
    @IsOptional()
    fecha_constitucion: string;

    @IsString()
    @IsOptional()
    representante_legal: string;

    @IsString()
    @IsOptional()
    curp: string;
    
    @IsString()
    @IsOptional()
    domicilio_fiscal: string;

    @IsString()
    @IsOptional()
    telefono: string;
    
    @IsEmail()
    @IsString()
    @IsOptional()
    correo_contanco: string;

    @IsString()
    @IsOptional()
    actividad_economica: string;

    @IsString()
    @IsOptional()
    capital_social: string;

    @IsNumber()
    @IsOptional()
    numero_empleados: number;

    @IsString()
    @IsOptional()
    banco_principal: string;

    @IsString()
    @IsOptional()
    sitio_web: string;

    @IsString()
    @IsOptional()
    regimen_fiscal: string;

    @IsString()
    @IsOptional()
    nombre_notario  : string;
    
    @IsString()
    @IsOptional()
    acta_constitutiva: string;
    
    @IsString()
    @IsOptional()
    rfc_empresa: string;
    
    @IsString()
    @IsOptional()
    identificacion_representante: string;

    @IsString()
    @IsOptional()
    comprobante_domicilio_fiscal : string;

    @IsString()
    @IsOptional()
    poder_notarial : string;

    @IsString()
    @IsOptional()
    logo_corporativo: string;

}