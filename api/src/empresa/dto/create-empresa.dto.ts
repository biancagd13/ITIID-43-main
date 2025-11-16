import {
    IsString,
    IsEmail,
    IsNumber
} from "class-validator";

export class CreateEmpresaDto {
    
    @IsString()
    razon_social: string;

    @IsString()
    rfc: string;

    @IsString()
    fecha_constitucion: string;

    @IsString()
    representante_legal: string;

    @IsString()
    curp: string;
    
    @IsString()
    domicilio_fiscal: string;

    @IsString()
    telefono: string;
    
    @IsEmail()
    @IsString()
    correo_contanco: string;

    @IsString()
    actividad_economica: string;

    @IsString()
    capital_social: string;

    @IsNumber()
    numero_empleados: number;

    @IsString()
    banco_principal: string;

    @IsString()
    sitio_web: string;

    @IsString()
    regimen_fiscal: string;

    @IsString()
    nombre_notario  : string;
    
    @IsString()
    acta_constitutiva: string;
    
    @IsString()
    rfc_empresa: string;
    
    @IsString()
    identificacion_representante: string;

    @IsString()
    comprobante_domicilio_fiscal : string;

    @IsString()
    poder_notarial : string;

    @IsString()
    logo_corporativo: string;
    
    }
