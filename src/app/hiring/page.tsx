"use client";


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import {
  candidates,
  jobOpenings,
  clients,
  hiringSummary,
  personName,
  PART_LABELS,
} from "@/lib/data";
import { formatDate } from "@/lib/date";

import * as React from "react";
import { useSearchParams } from "next/navigation";

const STAGES = ["applied", "screening", "interview", "offer", "hired", "rejected"] as const;

export default function HiringPage() {
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [stage, setStage] = React.useState(searchParams.get("stage") ?? "");

  let list = candidates;
  if (q) {
    const term = q.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.role.toLowerCase().includes(term) ||
        (c.client && c.client.toLowerCase().includes(term))
    );
  }
  if (stage) list = list.filter((c) => c.stage === stage);

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-h1">{PART_LABELS.hiring}</h1>
          <p className="text-small text-muted-foreground">
            Open roles, candidates in flight, and where we are with each.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Link href="/">
            <a className="inline-flex items-center gap-1 text-small text-muted-foreground hover:text-primary">← Back to home</a>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Open roles" value={hiringSummary.openRoles} variant="info" sub="Roles currently hiring" />
        <StatCard label="In interview" value={hiringSummary.inInterview} variant="warning" sub="Candidates interviewing" />
        <StatCard label="Offers out" value={hiringSummary.offersOut} variant="success" sub="Offers sent to candidates" />
      </div>

      <Card className="p-4">
        <form className="flex flex-col lg:flex-row gap-3 items-end" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col lg:flex-row gap-3 w-full lg:w-auto">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Search</label>
              <Input placeholder="candidate, role or client" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="min-w-[180px]">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Stage</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">All stages</option>
                {STAGES.map((s) => (
                  <option key={s} value={s}>{s.replace("_", " ")}</option>
                ))}
              </select>
            </div>
          </div>
          <Button variant="ghost" onClick={() => { setQ(""); setStage(""); }}>Clear</Button>
        </form>
      </Card>

      {/* Job openings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Job openings</CardTitle>
          <CardDescription>Open, paused and filled roles.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          <div className="grid gap-3 md:grid-cols-3">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.department}</p>
                  </div>
                  <StatusTag variant={job.status} label={job.status} />
                </div>
                <p className="text-xs text-muted-foreground mb-3">Owner: {personName(job.owner)}</p>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Candidates */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Candidates ({list.length})</CardTitle>
          <CardDescription>{list.length} of {candidates.length} candidates shown.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-6">
          {list.length === 0 ? (
            <EmptyState title="No candidates" description="Try adjusting your filters." className="p-4" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[26%]">Candidate</TableHead>
                  <TableHead className="w-[20%]">Role</TableHead>
                  <TableHead className="w-[20%]">Client</TableHead>
                  <TableHead className="w-[16%]">Stage</TableHead>
                  <TableHead className="w-[18%]">Applied</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell className="text-small">{c.role}</TableCell>
                    <TableCell className="text-small">{c.client || "Internal"}</TableCell>
                    <TableCell>
                      <StatusTag variant={c.stage} label={c.stage.replace("_", " ")} />
                    </TableCell>
                    <TableCell className="text-small">{formatDate(c.appliedAt)}</TableCell>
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

function StatCard({ label, value, variant, sub }: { label: string; value: number; variant: string; sub: string }) {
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
