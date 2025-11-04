import { Coffee } from "src/coffees/entities/coffee.entity";
import { Flavor } from "src/coffees/entities/flavor.entity/flavor.entity";
import { CoffeeRefactor1761914767299 } from "src/migrations/1761914767299-CoffeeRefactor";
import { SchemaSync1761915292170 } from "src/migrations/1761915292170-SchemaSync";
import { DataSource } from "typeorm";

export default new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'Joker144',
    database: 'postgres',
    entities: [Coffee , Flavor],
    migrations: [CoffeeRefactor1761914767299 , SchemaSync1761915292170],
  });