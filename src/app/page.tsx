"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "@/components/ui/alert";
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
  financeSummary,
  hiringSummary,
  salesSummary,
} from "@/lib/data";
import { useSavedRole } from "@/components/role-selector";
import { formatDate, formatRelative, formatCurrency } from "@/lib/date";

import * as React from "react";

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
  .slice(0, 6);

const hiringAttention = candidates
  .filter((c) => c.stage === "interview" || c.stage === "offer")
  .slice(0, 6);

const salesAttention = leads
  .filter((l) => l.stage === "proposal" || l.stage === "negotiation")
  .slice(0, 6);

const clientsWithMessages = clients.filter(
  (c) => c.lastMessageDirection === "inbound"
);

export default function Home() {
  const [role] = useSavedRole("editor");
  const allowed = new Set(ROLE_PARTS[role]);

  const show = (key: string) => allowed.has(key);

  return (
    <div className="space-y-6 p-4 lg:p-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <p className="text-small text-muted-foreground">
            {new Date(TODAY).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="text-h1 mb-1">What needs your attention today</h1>
          <p className="text-small text-muted-foreground">
            A single view across Projects, Clients, Finance, Hiring and Sales.
          </p>
        </div>
        <div className="flex items-end gap-3">
          <span className="text-muted-foreground text-small">Viewing as</span>
          <span className="ml-2 px-2.5 py-0.5 rounded-md bg-muted text-muted-foreground font-medium text-small uppercase tracking-wider">
            {role}
          </span>
        </div>
      </div>

      {/* Attention summary */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Attention at a glance</CardTitle>
        </CardHeader>
        <CardContent className="pb-6 pt-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard label="Waiting on us" value={waitingOnUs} variant="waiting-on-us" hint="Work we own that is not done" />
            <StatCard label="Waiting on client" value={waitingOnClient} variant="waiting-on-client" hint="In client review — we can't move until they respond" />
            <StatCard label="Overdue" value={overdue} variant="danger" hint="Past due — needs action now" />
            <StatCard label="Due today" value={dueToday} variant="warning" hint="Due by end of today" />
          </div>
          <div className="mt-4 flex items-center gap-2 text-small text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-info"></span>
            <span>Blue = waiting on us &nbsp;·&nbsp; Violet = waiting on client</span>
          </div>
        </CardContent>
      </Card>

      {/* Part widgets */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {show("projects") && <ProjectsWidget items={projectAttention} />}
        {show("clients") && <ClientsWidget items={clientsWithMessages} />}
        {show("finance") && <FinanceWidget items={financeAttention} />}
        {show("hiring") && <HiringWidget items={hiringAttention} />}
        {show("sales") && <SalesWidget items={salesAttention} />}
        {(!show("projects") && !show("clients") && !show("finance") && !show("hiring") && !show("sales")) || (
          <>
            {show("projects") ? null : null}
          </>
        )}
      </div>

      {/* Full-projects attention table when role allows */}
      {show("projects") && projectAttention.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-lg">Projects needing action</CardTitle>
              <p className="text-small text-muted-foreground">
                Overdue, due today, waiting on us or waiting on client.
              </p>
            </div>
            <Link href="/projects" className="text-sm text-primary hover:underline">
              View all projects →
            </Link>
          </CardHeader>
          <CardContent className="pt-0 pb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[26%]">Item</TableHead>
                  <TableHead className="w-[16%]">Client</TableHead>
                  <TableHead className="w-[16%]">Status</TableHead>
                  <TableHead className="w-[14%]">Priority</TableHead>
                  <TableHead className="w-[14%]">Due</TableHead>
                  <TableHead className="w-[14%]">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projectAttention.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell>{item.client}</TableCell>
                    <TableCell>
                      <StatusTag variant={item.status} />
                    </TableCell>
                    <TableCell>
                      <StatusTag variant="neutral" label={item.priority} />
                    </TableCell>
                    <TableCell>
                      {item.overdue ? (
                        <span className="text-danger font-medium">{formatDate(item.due)} · overdue</span>
                      ) : item.dueToday ? (
                        <span className="text-warning font-medium">{formatDate(item.due)} · today</span>
                      ) : (
                        formatDate(item.due)
                      )}
                    </TableCell>
                    <TableCell>
                      {item.owners.map((o) => personName(o)).join(", ")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {projectAttention.length === 0 && (
              <EmptyState title="All caught up" description="No projects need your attention right now." />
            )}
          </CardContent>
        </Card>
      )}

      <p className="text-caption text-muted-foreground text-center">
        Sample data anchored to {TODAY}. Role filter changes which parts appear — try switching to "Editor" to see only
        Projects and Clients.
      </p>
    </div>
  );
}

function StatCard({ label, value, variant, hint }: { label: string; value: number; variant: string; hint: string }) {
  const color = {
    "waiting-on-us": "text-info",
    "waiting-on-client": "text-accent",
    danger: "text-danger",
    warning: "text-warning",
  }[variant];
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption text-muted-foreground">{label}</p>
          <p className="text-h2 font-bold {color}">{value}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{hint}</p>
        </div>
      </div>
    </Card>
  );
}

function ProjectsWidget({ items }: { items: typeof projectAttention }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{PART_LABELS.projects}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        {items.length === 0 ? (
          <EmptyState title="All caught up" description="No project work needs attention." className="p-3" />
        ) : (
          <ul className="space-y-2">
            {items.slice(0, 4).map((item) => (
              <li key={item.id} className="flex items-center justify-between p-2 rounded-lg border border-background hover:bg-muted/30 cursor-pointer transition-colors group">
                <div className="flex-1">
                  <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.client}</p>
                </div>
                <div className="flex items-center gap-2">
                  {item.waitingOnClient ? (
                    <StatusTag variant="waiting-on-client" label="client" />
                  ) : item.waitingOnUs ? (
                    <StatusTag variant="waiting-on-us" label="us" />
                  ) : item.overdue ? (
                    <StatusTag variant="danger" label="overdue" />
                  ) : item.dueToday ? (
                    <StatusTag variant="warning" label="today" />
                  ) : (
                    <StatusTag variant={item.status} />
                  )}
                </div>
              </li>
            ))}
            {items.length > 4 && (
              <li className="p-2 text-center text-xs text-muted-foreground">
                +{items.length - 4} more
              </li>
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function ClientsWidget({ items }: { items: typeof clientsWithMessages }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{PART_LABELS.clients}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        {items.length === 0 ? (
          <EmptyState title="No new client messages" description="" className="p-3" />
        ) : (
          <ul className="space-y-2">
            {items.slice(0, 4).map((c) => (
              <li key={c.name} className="flex items-center justify-between p-2 rounded-lg border border-background hover:bg-muted/30 transition-colors">
                <Link
                  href={`/clients/${encodeURIComponent(c.name)}`}
                  className="flex-1"
                >
                  <p className="text-sm font-medium line-clamp-1">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.lastMessage}</p>
                </Link>
                <span className="text-xs text-muted-foreground">{formatRelative(c.lastMessageAt!)}</span>
              </li>
            ))}
            {items.length > 4 && (
              <li className="p-2 text-center text-xs text-muted-foreground">
                +{items.length - 4} more
              </li>
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function FinanceWidget({ items }: { items: typeof financeAttention }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{PART_LABELS.finance}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        <ul className="space-y-2">
          {items.slice(0, 4).map((inv) => (
            <li key={inv.id} className="flex items-center justify-between p-2 rounded-lg border border-background hover:bg-muted/30 transition-colors">
              <div className="flex-1">
                <p className="text-sm font-medium">{inv.client}</p>
                <p className="text-xs text-muted-foreground">Invoice {inv.id} · {formatCurrency(inv.amount)}</p>
              </div>
              <StatusTag
                variant={
                  inv.status === "overdue"
                    ? "danger"
                    : inv.status === "draft"
                    ? "draft"
                    : "sent"
                }
                label={inv.status}
              />
            </li>
          ))}
          {items.length === 0 && (
            <li className="p-2 text-center text-xs text-muted-foreground">Nothing needing attention</li>
          )}
          {items.length > 4 && (
            <li className="p-2 text-center text-xs text-muted-foreground">
              +{items.length - 4} more
            </li>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}

function HiringWidget({ items }: { items: typeof hiringAttention }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{PART_LABELS.hiring}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        {items.length === 0 ? (
          <EmptyState title="No hiring actions" description="" className="p-3" />
        ) : (
          <ul className="space-y-2">
            {items.slice(0, 4).map((c) => (
              <li key={c.id} className="flex items-center justify-between p-2 rounded-lg border border-background hover:bg-muted/30 transition-colors">
                <div className="flex-1">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.role} · {c.client || "internal"}</p>
                </div>
                <StatusTag variant={c.stage} label={c.stage.replace("_", " ")} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function SalesWidget({ items }: { items: typeof salesAttention }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{PART_LABELS.sales}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        {items.length === 0 ? (
          <EmptyState title="No active deals" description="" className="p-3" />
        ) : (
          <ul className="space-y-2">
            {items.slice(0, 4).map((l) => (
              <li key={l.id} className="flex items-center justify-between p-2 rounded-lg border border-background hover:bg-muted/30 transition-colors">
                <div className="flex-1">
                  <p className="text-sm font-medium">{l.company}</p>
                  <p className="text-xs text-muted-foreground">{l.contact} · {formatCurrency(l.value)}</p>
                </div>
                <StatusTag variant={l.stage} label={l.stage} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
