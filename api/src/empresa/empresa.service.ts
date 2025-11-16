import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Empresa } from "./entities/empresa.entity";
import { CreateEmpresaDto } from "./dto/create-empresa.dto";
import { UpdateEmpresaDto } from "./dto/update-empresa.dto";

@Injectable()
export class EmpresaService {

    constructor(
        @InjectRepository(Empresa)
        private empresaRepository: Repository<Empresa>,
    ) {}

    async create( createEmpresaDto: CreateEmpresaDto ){
        const register = this.empresaRepository.create( createEmpresaDto );
        return await this.empresaRepository.save( register );
    }

    async update( id_empresa: number, updateEmpresaDto: UpdateEmpresaDto ){
        return await this.empresaRepository.update( id_empresa, updateEmpresaDto );
    }

    async findOne( id_empresa: number ){
        return await this.empresaRepository.findBy( {id_empresa} );
    }

    async findAll( ){
        return await this.empresaRepository.find(  );
    }

    async remove( id_empresa: number ){
        return await this.empresaRepository.delete( id_empresa );
    }

}