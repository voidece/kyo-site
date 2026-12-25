import type { Metadata } from "next";
import Link from "next/link";
import { LuHouse } from "react-icons/lu";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Page Not Found",
	robots: {
		index: false,
		follow: true,
	},
};

export default function NotFound() {
	return (
		<section className="flex min-h-[min(70svh,36rem)] items-center justify-center px-6 py-20 sm:py-24">
			<div className="mx-auto max-w-md text-center">
				<p className="animate-fade-up text-[11px] text-primary/80 uppercase tracking-[0.2em]">
					Error 404
				</p>

				<div
					className="animate-fade-up mt-3 select-none font-bold text-7xl text-foreground leading-none tracking-[-0.04em] sm:text-8xl"
					style={{ animationDelay: "60ms" }}
				>
					404<span className="text-primary">.</span>
				</div>

				<div className="mx-auto my-6 h-px w-24 bg-border" />

				<h1
					className="animate-fade-up font-semibold text-foreground text-xl tracking-tight sm:text-2xl"
					style={{ animationDelay: "100ms" }}
				>
					Page Not Found
				</h1>

				<p
					className="animate-fade-up mx-auto mt-2.5 max-w-xs text-muted-foreground text-sm leading-relaxed sm:max-w-sm"
					style={{ animationDelay: "140ms" }}
				>
					Looks like this page went missing. It may have been moved, deleted, or never existed.
				</p>

				<div
					className="animate-fade-up mt-8 flex items-center justify-center"
					style={{ animationDelay: "180ms" }}
				>
					<Button
						asChild
						className="hover-lift h-10 rounded-none bg-primary px-6 font-semibold text-primary-foreground text-sm hover:bg-primary/90 active:scale-98 active:bg-primary/90"
					>
						<Link href="/" className="inline-flex items-center gap-2">
							<LuHouse aria-hidden="true" className="size-4" />
							Return to Home
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
