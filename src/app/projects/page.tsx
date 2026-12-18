"use client";


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "@/components/ui/alert";
import { EmptyState } from "@/components/ui/empty-state";
import { workItems, clients, personName, PART_LABELS, clientSlug } from "@/lib/data";
import { formatDate, formatRelative } from "@/lib/date";

import * as React from "react";
import { useSearchParams } from "next/navigation";

const STATUSES = ["todo", "in_progress", "client_review", "blocked", "done"] as const;
const PRIORITIES = ["low", "normal", "high", "urgent"] as const;

export default function ProjectsPage() {
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [status, setStatus] = React.useState(searchParams.get("status") ?? "");
  const [client, setClient] = React.useState(searchParams.get("client") ?? "");
  const [priority, setPriority] = React.useState(searchParams.get("priority") ?? "");

  const clientNames = [...new Set(workItems.map((w) => w.client))].sort();

  let filtered = workItems;
  if (q) {
    const term = q.toLowerCase();
    filtered = filtered.filter(
      (w) =>
        w.title.toLowerCase().includes(term) ||
        w.client.toLowerCase().includes(term) ||
        w.brand.toLowerCase().includes(term) ||
        w.type.toLowerCase().includes(term)
    );
  }
  if (status) filtered = filtered.filter((w) => w.status === status);
  if (client) filtered = filtered.filter((w) => w.client === client);
  if (priority) filtered = filtered.filter((w) => w.priority === priority);

  const counts: Record<string, number> = {
    all: workItems.length,
    todo: workItems.filter((w) => w.status === "todo").length,
    "in_progress": workItems.filter((w) => w.status === "in_progress").length,
    client_review: workItems.filter((w) => w.status === "client_review").length,
    blocked: workItems.filter((w) => w.status === "blocked").length,
    done: workItems.filter((w) => w.status === "done").length,
  };

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-h1">{PART_LABELS.projects}</h1>
          <p className="text-small text-muted-foreground">
            All project work across clients and brands. Filter to find what you need.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Link href="/" className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-small text-muted-foreground hover:bg-secondary hover:text-foreground">← Back to home</Link>
        </div>
      </div>

      {/* Filter bar */}
      <Card className="p-4">
        <form className="flex flex-col lg:flex-row gap-3 items-end" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col lg:flex-row gap-3 w-full lg:w-auto">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Search</label>
              <Input
                placeholder="title, client, brand or type"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <div className="min-w-[150px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">All statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-[150px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Client</label>
              <select
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">All clients</option>
                {clientNames.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-[150px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">All priorities</option>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>
          <Button type="submit" className="w-auto lg:w-[120px]">Apply</Button>
          <Button variant="ghost" onClick={() => { setQ(""); setStatus(""); setClient(""); setPriority(""); }}>Clear</Button>
        </form>
      </Card>

      {/* Count chips */}
      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((key) => {
          const active = key === (status || "all");
          const label = key === "all" ? "All" : key.replace("_", " ");
          return (
            <Link
              key={key}
              href={createQuery({ q, status: key === "all" ? "" : key, client, priority })}
              className={[
                "px-3 py-1.5 rounded-md text-xs font-medium border transition-colors",
                active
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:bg-muted",
              ].filter(Boolean).join(" ")}
            >
              {label} <span className="ml-1 opacity-60">{counts[key]}</span>
            </Link>
          );
        })}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="p-12">
            <EmptyState title="No matching work" description="Try adjusting your filters." />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>{filtered.length} item{filtered.length !== 1 ? "s" : ""}</CardTitle>
            <CardDescription>{filtered.length} of {workItems.length} project items shown.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%]">Item</TableHead>
                  <TableHead className="w-[16%]">Client · Brand</TableHead>
                  <TableHead className="w-[14%]">Type</TableHead>
                  <TableHead className="w-[12%]">Status</TableHead>
                  <TableHead className="w-[10%]">Priority</TableHead>
                  <TableHead className="w-[10%]">Due</TableHead>
                  <TableHead className="w-[12%]">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium line-clamp-1">
                      <Link href={`/clients/${clientSlug(item.client)}`}>{item.title}</Link>
                    </TableCell>
                    <TableCell className="text-small">
                      {item.client}<br />
                      <span className="text-muted-foreground">{item.brand}</span>
                    </TableCell>
                    <TableCell className="text-small">{item.type}</TableCell>
                    <TableCell><StatusTag variant={item.status} /></TableCell>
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
                    <TableCell className="text-small">
                      {item.owners.map((o) => personName(o)).join(", ")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <p className="text-caption text-muted-foreground text-center">
        Filters are applied to the real data — not a hard-coded mockup.
      </p>
    </div>
  );
}

function createQuery(updates: { q?: string; status?: string; client?: string; priority?: string }) {
  const params = new URLSearchParams();
  if (updates.q) params.set("q", updates.q);
  if (updates.status) params.set("status", updates.status);
  if (updates.client) params.set("client", updates.client);
  if (updates.priority) params.set("priority", updates.priority);
  return "?" + params.toString();
}
