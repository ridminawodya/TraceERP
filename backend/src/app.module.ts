import { Module } from '@nestjs/common';
import { AccountsController } from './accounts/accounts.controller';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { AuthGuard } from './auth/auth.guard';
import { AuthService } from './auth/auth.service';
import { PermissionGuard } from './auth/permission.guard';
import { DraftsController } from './ledger/drafts.controller';
import { LedgerController } from './ledger/ledger.controller';
import { PeriodsController } from './ledger/periods.controller';
import { TraceController } from './ledger/trace.controller';
import { PayablesController } from './payables/payables.controller';
import { PrismaService } from './prisma/prisma.service';
import { ReportsController } from './reports/reports.controller';
import { RolesController } from './roles/roles.controller';
import { SimulatorController } from './simulator/simulator.controller';
import { UsersController } from './users/users.controller';

import { WorkflowController } from './workflow/workflow.controller';

import { FraudController } from './fraud/fraud.controller';

@Module({
  controllers: [
    AppController, AuthController, AccountsController, UsersController, RolesController,
    LedgerController, TraceController, DraftsController, PeriodsController, PayablesController, ReportsController, SimulatorController, WorkflowController, FraudController,
  ],
  providers: [AppService, PrismaService, AuthService, AuthGuard, PermissionGuard],
})
export class AppModule {}
