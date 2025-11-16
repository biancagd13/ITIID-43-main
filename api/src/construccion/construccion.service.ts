import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Construccion } from "./entities/construccion.entity";
import { CreateConstruccionDto } from "./dto/create-construccion.dto";
import { UpdateConstruccionDto } from "./dto/update-construccion.dto";

@Injectable()
export class ConstruccionService {

    constructor(
        @InjectRepository(Construccion)
        private ConstruccionRepository: Repository<Construccion>,
    ) {}

    async create( createConstruccionDto: CreateConstruccionDto ){
        const register = this.ConstruccionRepository.create( createConstruccionDto );
        return await this.ConstruccionRepository.save( register );
    }

    async update( id_construccion: number, updateConstruccionDto: UpdateConstruccionDto ){
        return await this.ConstruccionRepository.update( id_construccion, updateConstruccionDto );
    }

    async findOne( id_construccion: number ){
        return await this.ConstruccionRepository.findBy( {id_construccion} );
    }

    async findAll( ){
        return await this.ConstruccionRepository.find(  );
    }

    async remove( id_construccion: number ){
        return await this.ConstruccionRepository.delete( id_construccion );
    }

}