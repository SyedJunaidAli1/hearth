"use client";


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import {
  leads,
  salesSummary,
  PART_LABELS,
} from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/date";

import * as React from "react";
import { useSearchParams } from "next/navigation";

const STAGES = ["prospect", "qualified", "proposal", "negotiation", "won", "lost"] as const;

export default function SalesPage() {
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [stage, setStage] = React.useState(searchParams.get("stage") ?? "");

  let list = leads;
  if (q) {
    const term = q.toLowerCase();
    list = list.filter(
      (l) =>
        l.company.toLowerCase().includes(term) ||
        l.contact.toLowerCase().includes(term) ||
        l.owner.toLowerCase().includes(term)
    );
  }
  if (stage) list = list.filter((l) => l.stage === stage);

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-h1">{PART_LABELS.sales}</h1>
          <p className="text-small text-muted-foreground">
            Leads, pipeline and deals — what's in play and what's closing.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Link href="/">
            <a className="inline-flex items-center gap-1 text-small text-muted-foreground hover:text-primary">← Back to home</a>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Pipeline" value={formatCurrency(salesSummary.pipeline)} variant="info" sub="Open deals in play" />
        <StatCard label="This month" value={formatCurrency(salesSummary.expectedThisMonth)} variant="warning" sub="Expected to close in November" />
        <StatCard label="Won this month" value={formatCurrency(salesSummary.wonThisMonth)} variant="success" sub="Closed-won in November" />
        <StatCard label="Active leads" value={list.filter((l) => l.stage !== "won" && l.stage !== "lost").length} variant="neutral" sub="Prospects to proposals" />
      </div>

      <Card className="p-4">
        <form className="flex flex-col lg:flex-row gap-3 items-end" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col lg:flex-row gap-3 w-full lg:w-auto">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Search</label>
              <Input placeholder="company or contact" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="min-w-[180px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Stage</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">All stages</option>
                {STAGES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <Button variant="ghost" onClick={() => { setQ(""); setStage(""); }}>Clear</Button>
        </form>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Leads ({list.length})</CardTitle>
          <CardDescription>{list.length} of {leads.length} leads shown.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          {list.length === 0 ? (
            <EmptyState title="No leads" description="Try adjusting your filters." className="p-4" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[22%]">Company</TableHead>
                  <TableHead className="w-[20%]">Contact</TableHead>
                  <TableHead className="w-[16%]">Stage</TableHead>
                  <TableHead className="w-[16%]">Value</TableHead>
                  <TableHead className="w-[16%]">Expected close</TableHead>
                  <TableHead className="w-[20%]">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-medium">{l.company}</TableCell>
                    <TableCell className="text-small">{l.contact}</TableCell>
                    <TableCell>
                      <StatusTag variant={l.stage as any} label={l.stage} />
                    </TableCell>
                    <TableCell className="font-medium">{formatCurrency(l.value)}</TableCell>
                    <TableCell className="text-small">
                      {l.expectedClose === "2026-11-20" ? <span className="text-warning font-medium">Today</span> : formatDate(l.expectedClose)}
                    </TableCell>
                    <TableCell className="text-small">{l.owner}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  label,
  value,
  variant,
  sub,
}: {
  label: string;
  value: string | number;
  variant: string;
  sub: string;
}) {
  const color = { info: "text-info", danger: "text-danger", warning: "text-warning", success: "text-success", neutral: "text-muted-foreground" }[variant];
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption text-muted-foreground">{label}</p>
          <p className="text-h2 font-bold {color}">{value}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
    </Card>
  );
}
