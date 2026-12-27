import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { PrismaService } from '../prisma/prisma.service';

type Flag = { level: 'high' | 'medium' | 'low'; title: string; detail: string };

// Weekend, or outside 8am to 6pm in Sri Lanka
const oddTime = (date: Date) => {
  const local = new Date(date.toLocaleString('en-US', { timeZone: process.env.TIME_ZONE ?? 'Asia/Colombo' }));
  return local.getDay() % 6 === 0 || local.getHours() < 8 || local.getHours() >= 18;
};

@Controller('fraud')
@UseGuards(AuthGuard, PermissionGuard)
export class FraudController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('audit.view')
  async scan(@Req() { auth }: AuthRequest) {
    const where = { tenant_id: auth.tenantId };
    const invoices = await this.prisma.supplier_invoice.findMany({ where, orderBy: { id: 'asc' } });
    const rules = await this.prisma.approval_rule.findMany({ where });
    const suppliers = await this.prisma.supplier.findMany({ where });
    const posts = await this.prisma.audit_log.findMany({
      where: { ...where, action: 'post' }, orderBy: { id: 'desc' }, take: 100,
    });
    const flags: Flag[] = [];
    const add = (level: Flag['level'], title: string, detail: string) =>
      flags.push({ level, title, detail });

    invoices.forEach((i, index) => {
      const name = `${suppliers.find((s) => s.id === i.supplier_id)?.name} ${i.invoice_no}`;
      const same = invoices.slice(0, index)
        .find((o) => o.supplier_id === i.supplier_id && o.amount.equals(i.amount));
      if (same) add('high', 'Possible duplicate', `${name} has the same amount as ${same.invoice_no}`);

      const nearRule = rules.find((r) =>
        i.amount.lte(r.above) && i.amount.gt(r.above.times(0.95)));
      if (nearRule) add('high', 'Just under an approval rule', `${name} is within 5% below ${nearRule.above.toFixed(2)}`);

      if (i.paid_by && i.paid_by === i.approved_by) {
        add('medium', 'Same person approved and paid', name);
      }

      const earlier = invoices.slice(0, index).filter((o) => o.supplier_id === i.supplier_id);
      if (earlier.length >= 3) {
        const average = earlier.reduce((sum, o) => sum + o.amount.toNumber(), 0) / earlier.length;
        if (i.amount.toNumber() > average * 3) {
          add('medium', 'Unusually large invoice', `${name} is over 3 times this supplier’s average`);
        }
      }
    });

    for (const post of posts.filter((p) => oddTime(p.created_at))) {
      add('low', 'Posted at an unusual time', `Journal #${post.entity_id}, weekend or outside 8am to 6pm`);
    }

    const order = { high: 0, medium: 1, low: 2 };
    return flags.sort((a, b) => order[a.level] - order[b.level]);
  }
}
