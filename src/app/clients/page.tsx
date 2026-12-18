"use client";


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { clients, workItems, invoices, communications, lastCommunicationByClient, PART_LABELS, TODAY } from "@/lib/data";
import { formatDate, formatRelative, formatCurrency } from "@/lib/date";

import * as React from "react";
import { useSearchParams } from "next/navigation";

export default function ClientsPage() {
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");

  let list = clients;
  if (q) {
    const term = q.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.brands.some((b) => b.toLowerCase().includes(term)) ||
        c.contact?.toLowerCase().includes(term)
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-h1">{PART_LABELS.clients}</h1>
          <p className="text-small text-muted-foreground">
            Every client, their brands, open work, and the last thing they said.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Link href="/">
            <a className="inline-flex items-center gap-1 text-small text-muted-foreground hover:text-primary">← Back to home</a>
          </Link>
        </div>
      </div>

      <Card className="p-4">
        <form className="flex gap-2 items-end" onSubmit={(e) => e.preventDefault()}>
          <label className="hidden">Search clients</label>
          <Input
            placeholder="Search client, brand or contact"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-[320px] max-w-full"
          />
          <span className="text-xs text-muted-foreground">
            {list.length} of {clients.length} clients
          </span>
        </form>
      </Card>

      {list.length === 0 ? (
        <Card>
          <CardContent className="p-12">
            <EmptyState title="No clients found" description="Try a different search." />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-0 pb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%]">Client</TableHead>
                  <TableHead className="w-[18%]">Brands</TableHead>
                  <TableHead className="w-[14%]">Contact</TableHead>
                  <TableHead className="w-[12%]">Open work</TableHead>
                  <TableHead className="w-[12%]">Awaiting payment</TableHead>
                  <TableHead className="w-[18%]">Last message</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.map((c) => {
                  const openWork = workItems.filter(
                    (w) => w.client === c.name && w.status !== "done"
                  ).length;
                  const awaitingPayment = invoices.filter(
                    (i) => i.client === c.name && i.status !== "paid"
                  ).length;
                  const last = lastCommunicationByClient(c.name);
                  return (
                    <TableRow key={c.name}>
                      <TableCell className="font-medium">
                        <Link href={`/clients/${encodeURIComponent(c.name)}`}>
                          {c.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-small">
                        {c.brands.map((b) => (
                          <span key={b} className="mr-2 inline-block px-2 py-0.5 rounded text-xs bg-secondary text-secondary-foreground">
                            {b}
                          </span>
                        ))}
                      </TableCell>
                      <TableCell className="text-small">{c.contact || "—"}</TableCell>
                      <TableCell className="text-small">
                        {openWork} open
                      </TableCell>
                      <TableCell className="text-small font-medium">
                        {awaitingPayment > 0 ? (
                          <span className="text-danger">{awaitingPayment}</span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-small">
                        {last ? (
                          <>
                            <p className="line-clamp-1">{last.snippet}</p>
                            <span className="text-xs text-muted-foreground block mt-0.5">
                              {last.direction === "inbound" ? "From client · " : ""}{formatRelative(last.at)}
                            </span>
                          </>
                        ) : (
                          <span className="text-muted-foreground">No messages</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
