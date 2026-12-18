"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusTag } from "@/components/ui/status-tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { Alert } from "@/components/ui/alert";

import * as React from "react";

const COLORS = [
  { name: "Background", swatch: "bg-background", text: "text-foreground" },
  { name: "Foreground", swatch: "bg-foreground", text: "text-background" },
  { name: "Primary", swatch: "bg-primary", text: "text-primary-foreground" },
  { name: "Primary hover", swatch: "bg-primary-hover", text: "text-primary-foreground" },
  { name: "Secondary", swatch: "bg-secondary", text: "text-secondary-foreground" },
  { name: "Muted", swatch: "bg-muted", text: "text-muted-foreground" },
  { name: "Accent", swatch: "bg-accent", text: "text-accent-foreground" },
  { name: "Border", swatch: "bg-border", text: "text-foreground" },
  { name: "Success", swatch: "bg-success", text: "text-success-foreground" },
  { name: "Warning", swatch: "bg-warning", text: "text-warning-foreground" },
  { name: "Danger", swatch: "bg-danger", text: "text-danger-foreground" },
  { name: "Info", swatch: "bg-info", text: "text-info-foreground" },
  { name: "Waiting on us", swatch: "bg-waiting-on-us", text: "text-waiting-on-us-foreground" },
  { name: "Waiting on client", swatch: "bg-waiting-on-client", text: "text-waiting-on-client-foreground" },
];

const TYPE_SCALE = [
  { name: "h1", class: "text-h1", sample: "Heading level 1", weight: "font-bold" },
  { name: "h2", class: "text-2xl font-semibold", sample: "Heading level 2" },
  { name: "h3", class: "text-xl font-semibold", sample: "Heading level 3" },
  { name: "h4", class: "text-lg font-semibold", sample: "Heading level 4" },
  { name: "body", class: "text-body leading-relaxed", sample: "Body text at the base size." },
  { name: "small", class: "text-small", sample: "Small supporting text." },
  { name: "caption", class: "text-caption", sample: "Caption / label text." },
  { name: "code", class: "text-code font-mono", sample: "const data = fetch();" },
];

const SPACING = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];

export default function DesignSystemPage() {
  return (
    <div className="p-4 lg:p-6 max-w-5xl mx-auto space-y-10">
      <div>
        <h1 className="text-h1">Design system</h1>
        <p className="text-small text-muted-foreground">
          One shared language so Projects, Clients, Finance, Hiring and Sales all feel like the same product.
        </p>
      </div>

      <Tabs defaultValue="tokens">
        <TabsList className="w-full">
          <TabsTrigger value="tokens">Tokens</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
        </TabsList>

        <TabsContent value="tokens" className="space-y-8">
          <section>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Colours</CardTitle>
                <CardDescription>
                  Semantic palette used across all five parts. Light mode shown; every colour inverts for dark mode.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-6">
                <div className="grid gap-2 md:grid-cols-4 lg:grid-cols-7">
                  {COLORS.map((c) => (
                    <div key={c.name} className="flex flex-col items-center gap-2 p-3 rounded-lg border border-background">
                      <div className={`w-full h-12 rounded-md ${c.swatch} ${c.text}`} />
                      <span className="text-xs font-medium">{c.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Type scale</CardTitle>
                <CardDescription>
                  Consistent font sizes and weights so hierarchy is predictable everywhere.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-6 space-y-4">
                {TYPE_SCALE.map((t) => (
                  <div key={t.name} className="flex items-center gap-4">
                    <span className="w-20 text-xs font-medium text-muted-foreground">{t.name}</span>
                    <p className={["text-sm font-medium", t.class, t.weight].filter(Boolean).join(" ")}>
                      {t.sample}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>

          <section>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Spacing</CardTitle>
                <CardDescription>
                  4px base scale. Use these for margins, padding and gaps.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-6">
                <div className="flex flex-wrap items-end gap-2">
                  {SPACING.map((s) => (
                    <div key={s} className="flex flex-col items-center gap-1">
                      <div className={`h-[{s * 4}px] w-[{s * 4}px] rounded border border-border bg-background`} />
                      <span className="text-[10px] text-muted-foreground">{s}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="components" className="space-y-8">
          <ComponentBlock
            name="Button"
            description="Primary action. Variants: primary, secondary, ghost, danger."
            preview={
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
              </div>
            }
            code={`<Button variant="primary" size="md">
  Save changes
</Button>`}
          />
          <ComponentBlock
            name="Input"
            description="Text input with focus ring and disabled state."
            preview={
              <div className="flex flex-col gap-2 w-72">
                <Input placeholder="Enter email" />
                <Input disabled placeholder="Disabled input" />
              </div>
            }
            code={`<Input placeholder="Search clients…" />`}
          />
          <ComponentBlock
            name="Table row"
            description="Row used inside <Table>. Hover state + optional selected state."
            preview={
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Oats storyboard v2</TableCell>
                    <TableCell><StatusTag variant="client_review" /></TableCell>
                    <TableCell className="text-small">Dec 2</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EV final cut</TableCell>
                    <TableCell><StatusTag variant="in_progress" /></TableCell>
                    <TableCell className="text-small">Dec 3</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            }
            code={`<TableRow>
  <TableCell>Oats storyboard v2</TableCell>
  <TableCell><StatusTag variant="client_review" /></TableCell>
</TableRow>`}
          />
          <ComponentBlock
            name="Status tag"
            description="Small pill for status, priority and waiting-on semantics."
            preview={
              <div className="flex flex-wrap gap-2">
                <StatusTag variant="todo" label="todo" />
                <StatusTag variant="in_progress" label="in progress" />
                <StatusTag variant="client_review" label="client review" />
                <StatusTag variant="blocked" label="blocked" />
                <StatusTag variant="done" label="done" />
                <StatusTag variant="waiting-on-us" label="waiting on us" />
                <StatusTag variant="waiting-on-client" label="waiting on client" />
                <StatusTag variant="overdue" label="overdue" />
              </div>
            }
            code={`<StatusTag variant="waiting-on-client" label="client" />`}
          />
          <ComponentBlock
            name="Card"
            description="Rounded container with header, title, content and footer sub-parts."
            preview={
              <Card className="w-72">
                <CardHeader>
                  <CardTitle>Sunrise Foods</CardTitle>
                  <CardDescription>Last message: storyboard feedback</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Three items need attention before Friday.</p>
                </CardContent>
                <CardFooterDemo>
                  <Button size="sm" variant="ghost">Open client</Button>
                </CardFooterDemo>
              </Card>
            }
            code={`<Card>
  <CardHeader>
    <CardTitle>Sunrise Foods</CardTitle>
  </CardHeader>
  <CardContent>…</CardContent>
</Card>`}
          />
          <ComponentBlock
            name="Tabs"
            description="Accessible tab group with content panels."
            preview={
              <Tabs defaultValue="a">
                <TabsList>
                  <TabsTrigger value="a">Overview</TabsTrigger>
                  <TabsTrigger value="b">Detail</TabsTrigger>
                </TabsList>
                <TabsContent value="a">Overview panel</TabsContent>
                <TabsContent value="b">Detail panel</TabsContent>
              </Tabs>
            }
            code={`<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>`}
          />
          <ComponentBlock
            name="Empty state"
            description="Shown when a list has no results."
            preview={
              <EmptyState title="No results found" description="Try adjusting your filters." className="w-72" />
            }
            code={`<EmptyState title="No results found" description="…" />`}
          />
          <ComponentBlock
            name="Alert"
            description="Callout banner. Variants: default, destructive, info, success, warning."
            preview={
              <div className="space-y-2 w-72">
                <Alert variant="info" title="Heads up">
                  The client call starts in 10 minutes.
                </Alert>
                <Alert variant="success" title="Saved">
                  Changes were saved successfully.
                </Alert>
                <Alert variant="destructive" title="Error">
                  Could not send the invoice.
                </Alert>
              </div>
            }
            code={`<Alert variant="info" title="Heads up">
  The client call starts in 10 minutes.
</Alert>`}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ComponentBlock({
  name,
  description,
  preview,
  code,
}: {
  name: string;
  description: string;
  preview: React.ReactNode;
  code: string;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-0 pb-6 grid gap-4 md:grid-cols-2">
        <div className="col-span-2 md:col-span-1">
          <div className="p-4 rounded-lg border border-background bg-background">{preview}</div>
        </div>
        <div className="md:col-span-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Usage
          </div>
          <div className="flex-1 rounded-md border border-background bg-muted/50 p-3 font-mono text-xs overflow-x-auto whitespace-pre">
            {code}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CardFooterDemo({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center p-4 pt-0">{children}</div>
  );
}
