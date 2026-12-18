"use client";


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import {
  invoices,
  bills,
  expenses,
  clients,
  financeSummary,
  PART_LABELS,
  TODAY,
} from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/date";

import * as React from "react";
import { useSearchParams } from "next/navigation";

export default function FinancePage() {
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [clientFilter, setClientFilter] = React.useState(searchParams.get("client") ?? "");
  const [statusFilter, setStatusFilter] = React.useState(searchParams.get("status") ?? "");

  let invList = invoices;
  let billList = bills;
  let expList = expenses;
  if (q) {
    const term = q.toLowerCase();
    invList = invList.filter(
      (i) => i.id.toLowerCase().includes(term) || i.client.toLowerCase().includes(term)
    );
    billList = billList.filter((b) => b.vendor.toLowerCase().includes(term));
    expList = expList.filter(
      (e) => e.client.toLowerCase().includes(term) || e.category.toLowerCase().includes(term)
    );
  }
  if (clientFilter) {
    invList = invList.filter((i) => i.client === clientFilter);
    expList = expList.filter((e) => e.client === clientFilter);
  }
  if (statusFilter) {
    invList = invList.filter((i) => i.status === statusFilter);
    billList = billList.filter((b) => b.status === statusFilter);
  }

  const clientNames = [...new Set([...invoices.map((i) => i.client), ...expenses.map((e) => e.client)])].sort();

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-h1">{PART_LABELS.finance}</h1>
          <p className="text-small text-muted-foreground">
            Invoices, bills and expenses. Who owes us, and who we owe.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Link href="/">
            <a className="inline-flex items-center gap-1 text-small text-muted-foreground hover:text-primary">← Back to home</a>
          </Link>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Outstanding" value={formatCurrency(financeSummary.outstanding)} variant="info" sub="Invoices not yet paid" />
        <StatCard label="Overdue" value={formatCurrency(financeSummary.overdue)} variant="danger" sub="Client invoices past due" />
        <StatCard label="Due today" value={financeSummary.dueToday} variant="warning" sub="Invoices due by end of today" />
        <StatCard label="Unpaid bills" value={financeSummary.unpaidBills} variant="neutral" sub="Bills we still need to pay" />
      </div>

      {/* Filter bar */}
      <Card className="p-4">
        <form className="flex flex-col lg:flex-row gap-3 items-end" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col lg:flex-row gap-3 w-full lg:w-auto">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Search</label>
              <Input placeholder="invoice, client or vendor" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="min-w-[180px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Client</label>
              <select value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">All clients</option>
                {clientNames.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="min-w-[160px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Status</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">All statuses</option>
                <option value="draft">Draft</option>
                <option value="sent">Sent</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="unpaid">Unpaid (bills)</option>
              </select>
            </div>
          </div>
          <Button variant="ghost" onClick={() => { setQ(""); setClientFilter(""); setStatusFilter(""); }}>Clear</Button>
        </form>
      </Card>

      {/* Invoices */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Invoices</CardTitle>
          <CardDescription>What clients owe us.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          {invList.length === 0 ? (
            <EmptyState title="No invoices" description="" className="p-4" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[14%]">Invoice</TableHead>
                  <TableHead className="w-[22%]">Client</TableHead>
                  <TableHead className="w-[16%]">Brand</TableHead>
                  <TableHead className="w-[14%]">Amount</TableHead>
                  <TableHead className="w-[14%]">Due</TableHead>
                  <TableHead className="w-[14%]">Status</TableHead>
                  <TableHead className="w-[16%]">Waiting on</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invList.map((inv) => {
                  let waiting = "—";
                  let wt = "neutral";
                  if (inv.status === "overdue") { waiting = "Client pays us"; wt = "waiting-on-client"; }
                  else if (inv.status === "draft") { waiting = "Us — send it"; wt = "waiting-on-us"; }
                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.id}</TableCell>
                      <TableCell className="font-medium">{inv.client}</TableCell>
                      <TableCell className="text-small">{inv.brand || "—"}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(inv.amount)}</TableCell>
                      <TableCell className="text-small">
                        {inv.due === TODAY ? <span className="text-warning font-medium">Today</span> : formatDate(inv.due)}
                      </TableCell>
                      <TableCell><StatusTag variant={inv.status as any} label={inv.status} /></TableCell>
                      <TableCell className="text-small">
                        <StatusTag variant={wt as any} label={waiting} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Bills */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Bills</CardTitle>
            <CardDescription>What we owe vendors.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-6">
            {billList.length === 0 ? (
              <EmptyState title="No bills" description="" className="p-4" />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[34%]">Vendor</TableHead>
                    <TableHead className="w-[20%]">Amount</TableHead>
                    <TableHead className="w-[20%]">Due</TableHead>
                    <TableHead className="w-[26%]">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {billList.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium">{b.vendor}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(b.amount)}</TableCell>
                      <TableCell className="text-small">{formatDate(b.due)}</TableCell>
                      <TableCell><StatusTag variant={b.status === "paid" ? "paid" : "danger"} label={b.status} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Expenses */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Expenses</CardTitle>
            <CardDescription>Client-related spend.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-6">
            {expList.length === 0 ? (
              <EmptyState title="No expenses" description="" className="p-4" />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[22%]">Client</TableHead>
                    <TableHead className="w-[26%]">Category</TableHead>
                    <TableHead className="w-[18%]">Amount</TableHead>
                    <TableHead className="w-[18%]">Date</TableHead>
                    <TableHead className="w-[16%]">Reimbursable</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expList.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="font-medium">{e.client}</TableCell>
                      <TableCell className="text-small">{e.category}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(e.amount)}</TableCell>
                      <TableCell className="text-small">{formatDate(e.date)}</TableCell>
                      <TableCell className="text-small">{e.reimbursable ? "Yes" : "No"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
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
  const color = {
    info: "text-info",
    danger: "text-danger",
    warning: "text-warning",
    neutral: "text-muted-foreground",
  }[variant];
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
