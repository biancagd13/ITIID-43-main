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
import { ConstruccionService } from './construccion.service';
import { CreateConstruccionDto } from './dto/create-construccion.dto';
import { UpdateConstruccionDto } from './dto/update-construccion.dto';

@Controller('construccion')
export class ConstruccionController {

    constructor(
        private readonly ConstruccionService: ConstruccionService,     
    ) {}

    @Post()
    async create( @Body( new ValidationPipe ) CreateConstruccionDto: CreateConstruccionDto ) {
        return await this.ConstruccionService.create( CreateConstruccionDto );
    }

    @Get()
    async findAll() {
        return await this.ConstruccionService.findAll();
  }

  @Get(':id_construccion')
  async findOne(@Param('id_construccion') id_construccion: number) {
    return await this.ConstruccionService.findOne(id_construccion);
  }

  @Patch(':id_construccion')
  async update(@Param('id_construccion') id_construccion: number, @Body() UpdateConstruccionDto: UpdateConstruccionDto) {
    return await this.ConstruccionService.update(id_construccion, UpdateConstruccionDto);
  }

  @Delete(':id_construccion')
  async remove(@Param('id_construccion') id_construccion: number) {
    return await this.ConstruccionService.remove(id_construccion);
  }

}