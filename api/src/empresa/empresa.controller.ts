import { 
    Controller, 
    Get, 
    Post, 
    Body, 
    Patch, 
    Param, 
    Delete,
    ValidationPipe
} from '@nestjs/common';
import { EmpresaService } from './empresa.service';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';

@Controller('empresa')
export class EmpresaController {

    constructor(
        private readonly empresaService: EmpresaService,     
    ) {}

    @Post()
    async create( @Body( new ValidationPipe ) CreateEmpresaDto: CreateEmpresaDto ) {
        return await this.empresaService.create( CreateEmpresaDto );
    }

    @Get()
    async findAll() {
        return await this.empresaService.findAll();
  }

  @Get(':id_empresa')
  async findOne(@Param('id_empresa') id_empresa: number) {
    return await this.empresaService.findOne(id_empresa);
  }

  @Patch(':id_empresa')
  async update(@Param('id_empresa') id_empresa: number, @Body() UpdateEmpresaDto: UpdateEmpresaDto) {
    return await this.empresaService.update(id_empresa, UpdateEmpresaDto);
  }

  @Delete(':id_empresa')
  async remove(@Param('id_empresa') id_empresa: number) {
    return await this.empresaService.remove(id_empresa);
  }

}