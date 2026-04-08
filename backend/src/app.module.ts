import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './graphql/users/users.module';
import { StocksModule } from './graphql/stocks/stocks.module';
import { ApolloDriverConfig, ApolloDriver } from '@nestjs/apollo';
import { GraphQLModule } from '@nestjs/graphql';
import { JwtModule } from '@nestjs/jwt';
import { AuthMiddleware } from './auth/auth.middleware';
import { SharedModule } from './shared/shared.module';
import { GraphQLError } from 'graphql';
import { ProductsModule } from './graphql/products/products.module';
import { BsaleModule } from './bsale/bsale.module';
import { OutInvoicesModule } from './graphql/outInvoices/outInvoices.module';
import { StockReceptionsModule } from './graphql/stockReceptions/stockReceptions.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { InInvoicesModule } from './graphql/inInvoices/inInvoices.module';
import { SeedModule } from './database/_seed/seed.module';
import { StockMovementsModule } from './graphql/stockMovements/stockMovements.module';
import { ServicesModule } from './services/services.module';
// import { SchedulerModule } from './scheduler/scheduler.module';
import { ErpModule } from './graphql/erp/erp.module';
import { CategoriesModule } from './graphql/categories/categories.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    SharedModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      autoSchemaFile: './schema.gql',
      playground: process.env.NODE_ENV !== 'production',
      introspection: process.env.NODE_ENV !== 'production',
      driver: ApolloDriver,
      context: ({ req, connection }) => {
        if (connection) {
          return { req: connection.context };
        }
        return { req };
      },
      formatError: (err) => {
        console.log('🚀 ~ file: app.module.ts:32 ~ err:', err);
        if (err.extensions && err.extensions.code === 'FORBIDDEN') {
          return new GraphQLError('No autorizado');
        }
        return new GraphQLError('Error Interno');
      },
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_KEY,
      signOptions: { expiresIn: '60d' },
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL'),
        dbName: configService.get<string>('MONGO_DB') || 'test',
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    StocksModule,
    ProductsModule,
    BsaleModule,
    OutInvoicesModule,
    InInvoicesModule,
    StockReceptionsModule,
    StockMovementsModule,
    SeedModule,
    ServicesModule,
    // SchedulerModule,
    ErpModule,
    CategoriesModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*');
  }
}
