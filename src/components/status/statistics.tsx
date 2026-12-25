"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { clampPercent, formatBytes, ratioPercent } from "@/lib/format";
import type { Node, Status } from "@/types";

export function BotStatistics({ status }: { status: Status }) {
	const groups = [
		{
			title: "Bot Health",
			items: [
				{ label: "Uptime", value: status.bot.uptime },
				{ label: "Latency", value: status.bot.ping > 0 ? `${status.bot.ping} ms` : "—" },
			],
		},
		{
			title: "Voice Load",
			items: [
				{ label: "Active", value: String(status.lavalink.players.active) },
				{ label: "Players", value: String(status.lavalink.players.total) },
			],
		},
	];

	return (
		<div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
			{groups.map((group) => (
				<div
					key={group.title}
					className="hover-lift border border-border bg-card px-4 py-3 hover:border-primary/35"
				>
					<span className="block text-[10px] text-muted-foreground/70 uppercase tracking-[0.16em]">
						{group.title}
					</span>
					<div className="mt-2.5 grid grid-cols-2 gap-4">
						{group.items.map((item, idx) => (
							<div key={item.label} className={idx > 0 ? "border-border border-l pl-4" : ""}>
								<span className="block text-[11px] text-muted-foreground">{item.label}</span>
								<p className="mt-0.5 font-semibold text-base text-foreground tabular-nums">
									{item.value}
								</p>
							</div>
						))}
					</div>
				</div>
			))}
		</div>
	);
}

export function LavalinkNodeInspector({ nodes, lastSync }: { nodes: Node[]; lastSync: ReactNode }) {
	const [selectedName, setSelectedName] = useState<string>(nodes[0]?.name ?? "");

	if (nodes.length === 0) {
		return (
			<div className="mt-6 border border-border bg-card p-5 text-muted-foreground text-xs">
				No audio nodes reported.
			</div>
		);
	}

	const activeNode = nodes.find((n) => n.name === selectedName) ?? nodes[0];
	const cpu = clampPercent(activeNode.cpu.load.lavalink);
	const systemCpu = clampPercent(activeNode.cpu.load.system);
	const ram = ratioPercent(activeNode.memory.used, activeNode.memory.reservable);
	const heap = ratioPercent(activeNode.memory.used, activeNode.memory.allocated);

	return (
		<div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12">
			<div className="space-y-2 md:col-span-4">
				<p className="text-[11px] text-muted-foreground uppercase tracking-[0.16em]">Select Node</p>
				{nodes.map((node) => {
					const selected = node.name === activeNode.name;
					return (
						<button
							key={node.name}
							type="button"
							aria-pressed={selected}
							onClick={() => setSelectedName(node.name)}
							className={`hover-lift flex w-full items-center justify-between border p-3.5 text-left ${
								selected
									? "border-primary/35 bg-primary/3 text-foreground"
									: "border-border bg-card text-muted-foreground hover:border-primary/35 hover:text-foreground active:border-primary/35 active:text-foreground"
							}`}
						>
							<div className="flex items-center gap-2.5">
								<span
									className={`size-2 shrink-0 ${node.connected ? "bg-primary" : "bg-destructive"}`}
								/>
								<span className="font-semibold text-xs">{node.name}</span>
							</div>
							<span className="text-[11px] tabular-nums">
								{node.playing}/{node.players}
							</span>
						</button>
					);
				})}
				<p className="pt-1 text-[11px] text-muted-foreground/70 tabular-nums">
					Last sync: {lastSync}
				</p>
			</div>

			<div className="hover-lift border border-border bg-card p-5 hover:border-primary/35 md:col-span-8">
				<div className="flex flex-wrap items-center justify-between gap-2 border-border border-b pb-4">
					<div>
						<h2 className="font-bold text-base text-foreground">{activeNode.name}</h2>
						<p className="mt-0.5 text-muted-foreground text-xs tabular-nums">
							Uptime: {activeNode.uptime} · {activeNode.cpu.cores} vCPU
						</p>
					</div>
					<Badge
						variant="outline"
						className={`h-auto rounded-none px-2.5 py-1 text-[11px] uppercase ${
							activeNode.connected
								? "border-primary/25 bg-primary/5 text-primary/90"
								: "border-destructive/30 bg-destructive/10 text-destructive"
						}`}
					>
						{activeNode.connected ? "Connected" : "Disconnected"}
					</Badge>
				</div>

				<div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
					<div>
						<div className="flex justify-between text-xs">
							<span className="text-muted-foreground">CPU · LAVALINK</span>
							<span className="text-foreground tabular-nums">{cpu.toFixed(1)}%</span>
						</div>
						<Progress
							value={cpu}
							className="mt-2"
							indicatorClassName={cpu > 60 ? "bg-warning" : "bg-primary"}
						/>
						<p className="mt-1.5 text-[11px] text-muted-foreground tabular-nums">
							System Load: {systemCpu.toFixed(1)}%
						</p>
					</div>

					<div>
						<div className="flex justify-between text-xs">
							<span className="text-muted-foreground">RAM · RESERVABLE</span>
							<span className="text-foreground tabular-nums">{ram.toFixed(1)}%</span>
						</div>
						<Progress
							value={ram}
							className="mt-2"
							indicatorClassName={ram > 70 ? "bg-warning" : "bg-primary"}
						/>
						<p className="mt-1.5 text-[11px] text-muted-foreground tabular-nums">
							{formatBytes(activeNode.memory.used)} / {formatBytes(activeNode.memory.reservable)}{" "}
							(Heap {heap.toFixed(0)}%)
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
