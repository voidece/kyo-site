"use client";

import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import { Button } from "@/components/ui/button";

const links = [
	{ href: "/", label: "Home", external: false },
	{ href: "/status", label: "Status", external: false },
	{ href: "/discord", label: "Discord", external: true },
];

const desktopLinks = links.filter((link) => link.href !== "/");

export function Navbar() {
	const pathname = usePathname();
	const [openPath, setOpenPath] = useState<string | null>(null);
	const navRef = useRef<HTMLElement>(null);
	const mobileOpen = openPath === pathname;

	useEffect(() => {
		if (!mobileOpen) return;

		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target as Node | null;
			if (!target || navRef.current?.contains(target)) {
				return;
			}
			setOpenPath(null);
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpenPath(null);
		};

		document.addEventListener("pointerdown", handlePointerDown, true);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("pointerdown", handlePointerDown, true);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [mobileOpen]);

	return (
		<header
			ref={navRef}
			className={cn(
				"fixed inset-x-0 top-0 z-50 border-border/80 border-b backdrop-blur-md transition-colors duration-200 motion-reduce:transition-none",
				mobileOpen ? "bg-background/95" : "bg-background/80",
			)}
		>
			<nav
				className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
				aria-label="Main navigation"
			>
				<div className="flex h-full items-center gap-6">
					<Link
						href="/"
						onClick={() => setOpenPath(null)}
						className="group flex items-center gap-2.5"
						aria-label="Kyo home"
					>
						<Image
							src="/logo.jpg"
							alt="Kyo"
							width={36}
							height={36}
							loading="eager"
							className="size-8 rounded-full object-cover ring-1 ring-foreground/10 transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
						/>
						<span className="font-bold text-foreground text-lg tracking-tight">Kyo</span>
					</Link>

					<span aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />

					<div className="hidden h-full items-center gap-5 md:flex">
						{desktopLinks.map((link) => {
							const isActive = !link.external && pathname === link.href;
							return (
								<Link
									key={link.href}
									href={link.href}
									prefetch={link.external ? false : undefined}
									target={link.external ? "_blank" : undefined}
									rel={link.external ? "noopener noreferrer" : undefined}
									className={cn(
										"relative flex h-full items-center gap-1 font-medium text-[13px] transition-colors duration-200",
										isActive
											? "text-foreground"
											: "text-muted-foreground hover:text-foreground active:text-foreground",
									)}
								>
									<span>{link.label}</span>
									{link.external && (
										<LuArrowUpRight aria-hidden="true" className="size-3.5 opacity-60" />
									)}
									<span
										aria-hidden="true"
										className={cn(
											"absolute inset-x-0 bottom-0 h-0.5 bg-primary transition-opacity duration-200",
											isActive ? "opacity-100" : "opacity-0",
										)}
									/>
								</Link>
							);
						})}
					</div>
				</div>

				<div className="flex items-center gap-2">
					<Button
						asChild
						className="hidden h-8 rounded-none bg-foreground px-3.5 font-semibold text-[13px] text-background duration-200 hover:bg-foreground/90 active:scale-98 active:bg-foreground/90 md:inline-flex"
					>
						<Link href="/invite" prefetch={false} target="_blank" rel="noopener noreferrer">
							Authorize
						</Link>
					</Button>

					<button
						type="button"
						className="inline-flex size-10 cursor-pointer items-center justify-center border border-border bg-card text-muted-foreground transition-colors hover:border-primary/35 hover:bg-muted/25 hover:text-foreground active:scale-95 active:border-primary/35 active:bg-muted/25 active:text-foreground md:hidden"
						onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
						aria-expanded={mobileOpen}
						aria-controls="mobile-navigation"
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
					>
						{mobileOpen ? (
							<LuX aria-hidden="true" className="size-5" />
						) : (
							<LuMenu aria-hidden="true" className="size-5" />
						)}
					</button>
				</div>
			</nav>

			<div
				id="mobile-navigation"
				className={cn(
					"grid overflow-hidden transition-[grid-template-rows,opacity,visibility] duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none md:hidden",
					mobileOpen
						? "visible grid-rows-[1fr] opacity-100"
						: "pointer-events-none invisible grid-rows-[0fr] opacity-0",
				)}
			>
				<div
					className={cn(
						"min-h-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none",
						mobileOpen ? "translate-y-0" : "-translate-y-1.5",
					)}
				>
					<div className="mx-auto max-w-5xl border-border/80 border-t px-6 py-4">
						<div className="flex flex-col gap-1.5">
							{links.map((link) => {
								const isActive = !link.external && pathname === link.href;
								return (
									<Link
										key={link.href}
										href={link.href}
										prefetch={link.external ? false : undefined}
										target={link.external ? "_blank" : undefined}
										rel={link.external ? "noopener noreferrer" : undefined}
										onClick={() => setOpenPath(null)}
										className={cn(
											"flex items-center justify-between border-l-2 py-2.5 pl-3 font-medium text-sm transition-colors",
											isActive
												? "border-primary text-foreground"
												: "border-transparent text-muted-foreground hover:text-foreground active:text-foreground",
										)}
									>
										<span>{link.label}</span>
										{link.external && (
											<LuArrowUpRight aria-hidden="true" className="size-4 opacity-60" />
										)}
									</Link>
								);
							})}
						</div>
						<div className="mt-3 border-border/80 border-t pt-3">
							<Button
								asChild
								className="h-9 w-full rounded-none bg-foreground font-semibold text-[13px] text-background duration-200 hover:bg-foreground/90 active:scale-98 active:bg-foreground/90"
							>
								<Link
									href="/invite"
									prefetch={false}
									target="_blank"
									rel="noopener noreferrer"
									onClick={() => setOpenPath(null)}
								>
									Authorize
								</Link>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
