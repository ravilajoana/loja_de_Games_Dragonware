import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './entities/produto.entity';
import { ProdutoController } from './services/produto.service';
import { ProdutoService } from './services/produto.service';

@Module({
  imports: [TypeOrmModule.forFeature([Produto])],
  providers: [ProdutoController],
  controllers: [ProdutoService],
  exports: [ProdutoService],
})
export class ProdutoModule {}
