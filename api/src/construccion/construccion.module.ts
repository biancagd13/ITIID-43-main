import { Module } from "@nestjs/common";
import { ConstruccionService } from "./construccion.service";
import { ConstruccionController } from "./construccion.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Construccion } from "./entities/construccion.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Construccion,
        ]),
    ],
    controllers: [ ConstruccionController ],
    providers: [ ConstruccionService ],
})
export class ConstruccionModule{}
