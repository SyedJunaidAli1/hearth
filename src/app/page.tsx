"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusTag } from "@/components/ui/status-tag";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import {
  workItems,
  clients,
  invoices,
  candidates,
  leads,
  TODAY,
  ROLE_PARTS,
  PART_LABELS,
  personName,
  clientSlug,
} from "@/lib/data";
import { useSavedRole } from "@/components/role-selector";
import { formatDate, formatRelative, formatCurrency } from "@/lib/date";

const waitingOnUs = workItems.filter((w) => w.waitingOnUs).length;
const waitingOnClient = workItems.filter((w) => w.waitingOnClient).length;
const overdue = workItems.filter((w) => w.overdue).length;
const dueToday = workItems.filter((w) => w.dueToday).length;

const projectAttention = workItems
  .filter((w) => w.overdue || w.dueToday || w.waitingOnClient || w.waitingOnUs)
  .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0))
  .slice(0, 6);

const financeAttention = invoices
  .filter((i) => i.status === "overdue" || i.due === TODAY || i.status === "draft")
  .slice(0, 4);

const hiringAttention = candidates
  .filter((c) => c.stage === "interview" || c.stage === "offer")
  .slice(0, 4);

const salesAttention = leads
  .filter((l) => l.stage === "proposal" || l.stage === "negotiation")
  .slice(0, 4);

const clientsWithMessages = clients
  .filter((c) => c.lastMessageDirection === "inbound")
  .sort((a, b) => ((b.lastMessageAt ?? "") > (a.lastMessageAt ?? "") ? 1 : -1));

const STAT_TONE: Record<string, string> = {
  "waiting-on-us": "text-waiting-on-us",
  "waiting-on-client": "text-waiting-on-client",
  danger: "text-danger",
  warning: "text-warning",
  info: "text-info",
  success: "text-success",
  neutral: "text-muted-foreground",
};

export default function Home() {
  const [role] = useSavedRole("editor");
  const allowed = new Set(ROLE_PARTS[role]);
  const show = (key: string) => allowed.has(key);

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 lg:p-8">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <p className="text-caption font-medium uppercase tracking-wider text-muted-foreground">
            {new Date(TODAY).toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1 className="mt-1 text-h1">What needs your attention today</h1>
          <p className="mt-1 text-small text-muted-foreground">
            One view across Projects, Clients, Finance, Hiring and Sales.
          </p>
        </div>
        <div className="flex items-center gap-2 text-small text-muted-foreground">
          Viewing as
          <span className="rounded-md bg-secondary px-2 py-1 text-xs font-semibold uppercase tracking-wider">
            {role}
          </span>
        </div>
      </div>

      {/* Attention summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Waiting on us" value={waitingOnUs} tone="waiting-on-us" hint="Work we own, not done" />
        <StatTile label="Waiting on client" value={waitingOnClient} tone="waiting-on-client" hint="In client review" />
        <StatTile label="Overdue" value={overdue} tone="danger" hint="Past due date" />
        <StatTile label="Due today" value={dueToday} tone="warning" hint="Due by end of today" />
      </div>

      {/* Part widgets */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {show("projects") && (
          <ProjectsWidget items={projectAttention} />
        )}
        {show("clients") && <ClientsWidget items={clientsWithMessages} />}
        {show("finance") && <FinanceWidget items={financeAttention} />}
        {show("hiring") && <HiringWidget items={hiringAttention} />}
        {show("sales") && <SalesWidget items={salesAttention} />}
      </div>

      {/* Projects needing action */}
      {show("projects") && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div>
              <CardTitle>Projects needing action</CardTitle>
              <p className="mt-1 text-small text-muted-foreground">
                Overdue, due today, waiting on us or waiting on client.
              </p>
            </div>
            <Link href="/projects" className="text-small font-medium text-accent hover:underline">
              View all →
            </Link>
          </CardHeader>
          <CardContent>
            {projectAttention.length === 0 ? (
              <EmptyState
                title="All caught up"
                description="No projects need your attention right now."
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[30%]">Item</TableHead>
                    <TableHead className="w-[16%]">Client</TableHead>
                    <TableHead className="w-[16%]">Status</TableHead>
                    <TableHead className="w-[12%]">Priority</TableHead>
                    <TableHead className="w-[14%]">Due</TableHead>
                    <TableHead className="w-[12%]">Owner</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectAttention.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell className="text-muted-foreground">{item.client}</TableCell>
                      <TableCell>
                        <StatusTag variant={item.status} />
                      </TableCell>
                      <TableCell>
                        <StatusTag variant="neutral" label={item.priority} />
                      </TableCell>
                      <TableCell>
                        {item.overdue ? (
                          <span className="font-medium text-danger">
                            {formatDate(item.due)} · overdue
                          </span>
                        ) : item.dueToday ? (
                          <span className="font-medium text-warning">
                            {formatDate(item.due)} · today
                          </span>
                        ) : (
                          formatDate(item.due)
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.owners.map((o) => personName(o)).join(", ")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col items-center gap-1 pb-2 text-center text-caption text-muted-foreground sm:flex-row sm:justify-center sm:gap-2">
        <span>Sample data anchored to {TODAY}. Switch the role to change which parts appear.</span>
        <Link href="/design-system" className="font-medium text-accent hover:underline sm:border-l sm:border-border sm:pl-2">
          Design system →
        </Link>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: number;
  tone: string;
  hint: string;
}) {
  return (
    <Card className="p-4">
      <p className="text-caption font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className={`mt-1 text-3xl font-bold tabular-nums ${STAT_TONE[tone] ?? ""}`}>
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </Card>
  );
}

function WidgetShell({
  title,
  href,
  count,
  children,
}: {
  title: string;
  href?: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold tabular-nums">
            {count}
          </span>
          {href && (
            <Link href={href} className="text-xs font-medium text-accent hover:underline">
              Open
            </Link>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">{children}</CardContent>
    </Card>
  );
}

function ProjectsWidget({ items }: { items: typeof projectAttention }) {
  return (
    <WidgetShell title={PART_LABELS.projects} href="/projects" count={items.length}>
      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-muted-foreground">
          No project work needs attention.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.slice(0, 4).map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 px-2 py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-small font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                  {item.client} · due {formatDate(item.due)}
                </p>
              </div>
              {item.waitingOnClient ? (
                <StatusTag variant="waiting-on-client" label="client" />
              ) : item.waitingOnUs ? (
                <StatusTag variant="waiting-on-us" label="us" />
              ) : item.overdue ? (
                <StatusTag variant="overdue" label="overdue" />
              ) : (
                <StatusTag variant="warning" label="today" />
              )}
            </li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}

function ClientsWidget({ items }: { items: typeof clientsWithMessages }) {
  return (
    <WidgetShell title={PART_LABELS.clients} href="/clients" count={items.length}>
      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-muted-foreground">
          No new client messages.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.slice(0, 4).map((c) => (
            <li key={c.name}>
              <Link
                href={`/clients/${clientSlug(c.name)}`}
                className="block rounded-lg px-2 py-2 transition-colors hover:bg-background"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-small font-medium">{c.name}</p>
                  <span className="text-xs text-muted-foreground">
                    {c.lastMessageAt ? formatRelative(c.lastMessageAt) : ""}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                  “{c.lastMessage}”
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}

function FinanceWidget({ items }: { items: typeof financeAttention }) {
  return (
    <WidgetShell title={PART_LABELS.finance} href="/finance" count={items.length}>
      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-muted-foreground">
          Nothing needing attention.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((inv) => (
            <li key={inv.id} className="flex items-center justify-between gap-2 px-2 py-2">
              <div className="min-w-0">
                <p className="truncate text-small font-medium">{inv.client}</p>
                <p className="text-xs text-muted-foreground">
                  {inv.id} · {formatCurrency(inv.amount)}
                </p>
              </div>
              <StatusTag
                variant={inv.status === "overdue" ? "overdue" : inv.status}
                label={inv.status}
              />
            </li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}

function HiringWidget({ items }: { items: typeof hiringAttention }) {
  return (
    <WidgetShell title={PART_LABELS.hiring} href="/hiring" count={items.length}>
      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-muted-foreground">
          No hiring actions.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-2 px-2 py-2">
              <div className="min-w-0">
                <p className="truncate text-small font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">
                  {c.role} · {c.client ?? "internal"}
                </p>
              </div>
              <StatusTag variant={c.stage} label={c.stage} />
            </li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}

function SalesWidget({ items }: { items: typeof salesAttention }) {
  return (
    <WidgetShell title={PART_LABELS.sales} href="/sales" count={items.length}>
      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-muted-foreground">
          No active deals.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-2 px-2 py-2">
              <div className="min-w-0">
                <p className="truncate text-small font-medium">{l.company}</p>
                <p className="text-xs text-muted-foreground">
                  {l.contact} · {formatCurrency(l.value)}
                </p>
              </div>
              <StatusTag variant={l.stage} label={l.stage} />
            </li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}
