"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "@/components/ui/alert";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { clientByName, workItems, invoices, expenses, candidates, communications, lastCommunicationByClient, personName, PART_LABELS, TODAY } from "@/lib/data";
import { formatDate, formatRelative, formatCurrency } from "@/lib/date";

import * as React from "react";

export default function ClientPage({ params }: { params: { slug: string } }) {
  const client = clientByName(decodeURIComponent(params.slug));
  if (!client) return <div className="p-6">Client not found.</div>;

  const clientWork = workItems.filter((w) => w.client === client.name);
  const openWork = clientWork.filter((w) => w.status !== "done");
  const waitingOnUs = clientWork.filter((w) => w.waitingOnUs).length;
  const waitingOnClient = clientWork.filter((w) => w.waitingOnClient).length;
  const overdue = clientWork.filter((w) => w.overdue).length;
  const dueToday = clientWork.filter((w) => w.dueToday).length;

  const clientInvoices = invoices.filter((i) => i.client === client.name);
  const awaitingPayment = clientInvoices.filter((i) => i.status !== "paid");
  const overdueInvoices = clientInvoices.filter((i) => i.status === "overdue");

  const clientExpenses = expenses.filter((e) => e.client === client.name);
  const clientCandidates = candidates.filter((c) => c.client === client.name);
  const last = lastCommunicationByClient(client.name);

  return (
    <div className="p-4 lg:p-6 max-w-6xl mx-auto space-y-5">
      <Link href="/clients" className="inline-flex items-center gap-1 text-small text-muted-foreground hover:text-primary mb-2">
        ← All clients
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-h1">{client.name}</h1>
            {awaitingPayment.length > 0 && (
              <StatusTag variant="danger" label={`${awaitingPayment} unpaid invoice{awaitingPayment !== 1 ? "s" : ""}`} />
            )}
          </div>
          <p className="text-small text-muted-foreground">
            {client.contact ? `Contact: ${client.contact}` : ""}{" "}
            {client.email ? `· ${client.email}` : ""}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {client.brands.map((b) => (
              <span key={b} className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-border bg-background text-sm text-muted-foreground">
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-end gap-3 md:flex-1 md:justify-end">
          <Button variant="ghost" asChild>
            <a href={`/projects?client=${encodeURIComponent(client.name)}`}>Open project work</a>
          </Button>
          <Button variant="ghost" asChild>
            <a href={`/finance?client=${encodeURIComponent(client.name)}`}>Open finance</a>
          </Button>
        </div>
      </div>

      {/* =====================================================================
          TOP OF PAGE — the last thing the client said (no scrolling needed)
          ===================================================================== */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Last thing the client said</CardTitle>
              <CardDescription>
                Shown first so you walk into the call prepared.
              </CardDescription>
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {last ? last.channel : "email"}
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          {last ? (
            <div className="flex gap-3">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground text-sm font-medium">
                {client.contact?.split(" ").map((n) => n[0]).join("") || "?"}
              </div>
              <div className="flex-1">
                <p className="text-base leading-relaxed">{last.snippet}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <span>{last.direction === "inbound" ? "From client" : "To client"}</span>
                  <span>·</span>
                  <span>{formatRelative(last.at)}</span>
                  <span>·</span>
                  <span>{formatDate(last.at)}</span>
                </div>
              </div>
            </div>
          ) : (
            <EmptyState title="No messages yet" description="This client hasn't messaged us." className="p-4" />
          )}
        </CardContent>
      </Card>

      {/* Waiting on us vs waiting on client — obvious split */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">What's waiting before the call</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          <div className="grid grid-cols-2 gap-4">
            <WaitingPanel
              label="Waiting on us"
              color="bg-info/10 border-info/20 text-info"
              dot="bg-info"
              count={waitingOnUs}
              overdue={overdue}
              dueToday={dueToday}
              items={clientWork.filter((w) => w.waitingOnUs).slice(0, 5)}
            />
            <WaitingPanel
              label="Waiting on client"
              color="bg-accent/10 border-accent/20 text-accent"
              dot="bg-accent"
              count={waitingOnClient}
              overdue={0}
              dueToday={0}
              items={clientWork.filter((w) => w.waitingOnClient).slice(0, 5)}
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="projects">
        <TabsList className="w-full">
          <TabsTrigger value="projects">Projects ({openWork.length} open)</TabsTrigger>
          <TabsTrigger value="finance">Finance ({awaitingPayment.length} unpaid)</TabsTrigger>
          {clientCandidates.length > 0 && (
            <TabsTrigger value="hiring">Hiring ({clientCandidates.length})</TabsTrigger>
          )}
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-3">
          {openWork.length === 0 ? (
            <EmptyState title="No open project work" description="Everything for this client is done." className="p-4" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[34%]">Item</TableHead>
                  <TableHead className="w-[16%]">Type</TableHead>
                  <TableHead className="w-[14%]">Status</TableHead>
                  <TableHead className="w-[10%]">Priority</TableHead>
                  <TableHead className="w-[14%]">Due</TableHead>
                  <TableHead className="w-[12%]">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {openWork.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium line-clamp-1">{item.title}</TableCell>
                    <TableCell className="text-small">{item.type}</TableCell>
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
                    <TableCell className="text-small">
                      {item.owners.map((o) => personName(o)).join(", ")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TabsContent>

        <TabsContent value="finance" className="space-y-3">
          {clientInvoices.length === 0 ? (
            <EmptyState title="No finance records" description="" className="p-4" />
          ) : (
            <>
              <Card className="p-4">
                <CardHeader className="pb-2 flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Invoices</CardTitle>
                  <span className="text-xs font-medium text-muted-foreground">
                    {formatCurrency(clientInvoices.reduce((s, i) => s + i.amount, 0))} total
                  </span>
                </CardHeader>
                <CardContent className="pt-0 pb-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[16%]">Invoice</TableHead>
                        <TableHead className="w-[26%]">Brand</TableHead>
                        <TableHead className="w-[18%]">Amount</TableHead>
                        <TableHead className="w-[14%]">Due</TableHead>
                        <TableHead className="w-[14%]">Status</TableHead>
                        <TableHead className="w-[12%]">Waiting on</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clientInvoices.map((inv) => {
                        let waiting = "—";
                        let wt = "neutral";
                        if (inv.status === "overdue") { waiting = "client"; wt = "waiting-on-client"; }
                        else if (inv.status === "draft") { waiting = "us"; wt = "waiting-on-us"; }
                        return (
                          <TableRow key={inv.id}>
                            <TableCell className="font-medium">{inv.id}</TableCell>
                            <TableCell className="text-small">{inv.brand || "—"}</TableCell>
                            <TableCell className="font-medium">{formatCurrency(inv.amount)}</TableCell>
                            <TableCell className="text-small">
                              {inv.due === TODAY ? <span className="text-warning font-medium">today</span> : formatDate(inv.due)}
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
                </CardContent>
              </Card>
              <Card className="p-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Reimbursable expenses</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-6">
                  {clientExpenses.length === 0 ? (
                    <p className="text-small text-muted-foreground">No expenses recorded.</p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[40%]">Category</TableHead>
                          <TableHead className="w-[20%]">Amount</TableHead>
                          <TableHead className="w-[20%]">Date</TableHead>
                          <TableHead className="w-[20%]">Reimbursable</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {clientExpenses.map((e) => (
                          <TableRow key={e.id}>
                            <TableCell className="text-small">{e.category}</TableCell>
                            <TableCell className="text-small font-medium">{formatCurrency(e.amount)}</TableCell>
                            <TableCell className="text-small">{formatDate(e.date)}</TableCell>
                            <TableCell className="text-small">{e.reimbursable ? "Yes" : "No"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {clientCandidates.length > 0 && (
          <TabsContent value="hiring" className="space-y-3">
            <Card className="p-4">
              <CardContent className="pt-0 pb-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[34%]">Candidate</TableHead>
                      <TableHead className="w-[20%]">Role</TableHead>
                      <TableHead className="w-[20%]">Stage</TableHead>
                      <TableHead className="w-[26%]">Owner</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clientCandidates.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell className="text-small">{c.role}</TableCell>
                        <TableCell><StatusTag variant={c.stage} label={c.stage.replace("_", " ")} /></TableCell>
                        <TableCell className="text-small">{personName(c.owner)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="activity" className="space-y-3">
          <Card className="p-4">
            <CardContent className="pt-0 pb-6">
              {communications.filter((c) => c.client === client.name).length === 0 ? (
                <p className="text-small text-muted-foreground">No activity recorded.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[44%]">Message</TableHead>
                      <TableHead className="w-[16%]">Channel</TableHead>
                      <TableHead className="w-[14%]">Direction</TableHead>
                      <TableHead className="w-[26%]">When</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {communications
                      .filter((c) => c.client === client.name)
                      .sort((a, b) => (b.at > a.at ? 1 : -1))
                      .map((c) => (
                        <TableRow key={c.id}>
                          <TableCell className="text-small line-clamp-1">{c.snippet}</TableCell>
                          <TableCell className="text-small">{c.channel}</TableCell>
                          <TableCell className="text-small">
                            <StatusTag
                              variant={c.direction === "inbound" ? "waiting-on-client" : "waiting-on-us"}
                              label={c.direction}
                            />
                          </TableCell>
                          <TableCell className="text-small">{formatRelative(c.at)}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function WaitingPanel({
  label,
  color,
  dot,
  count,
  overdue,
  dueToday,
  items,
}: {
  label: string;
  color: string;
  dot: string;
  count: number;
  overdue: number;
  dueToday: number;
  items: any[];
}) {
  return (
    <Card className={`p-4 border border-border ${color}`}>
      <div className="flex items-start gap-3">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${dot} text-white text-sm font-bold`}>
          {label === "Waiting on us" ? "US" : "CL"}
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-h2 font-bold">{count}</p>
          {overdue > 0 && (
            <p className="text-xs text-danger font-medium mt-0.5">{overdue} overdue</p>
          )}
          {dueToday > 0 && overdue === 0 && (
            <p className="text-xs text-warning font-medium mt-0.5">{dueToday} due today</p>
          )}
        </div>
      </div>
      <div className="mt-4">
        {items.length === 0 ? (
          <p className="text-xs text-muted-foreground">Nothing waiting.</p>
        ) : (
          <ul className="space-y-1.5">
            {items.map((item) => (
              <li key={item.id} className="text-xs">
                <span className="font-medium line-clamp-1">{item.title}</span>
                <br />
                <span className="text-muted-foreground">{item.due ? formatDate(item.due) : "no due date"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
