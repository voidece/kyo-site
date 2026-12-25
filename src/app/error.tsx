"use client";

import type { ErrorInfo } from "next/error";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: ErrorInfo) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<section className="flex flex-1 items-center justify-center py-24">
			<div className="text-center">
				<h1 className="font-bold text-3xl text-foreground">Something went wrong</h1>
				<p className="mt-4 max-w-sm text-muted-foreground">
					An unexpected error occurred. Please try again.
				</p>
				<div className="mt-8 flex items-center justify-center gap-4">
					<Button
						onClick={() => retry()}
						className="hover-lift h-10 rounded-none bg-primary px-6 font-semibold text-primary-foreground text-sm hover:bg-primary/90 active:scale-98 active:bg-primary/90"
					>
						Try again
					</Button>
					<Button
						asChild
						variant="ghost"
						className="h-10 rounded-none border border-border px-6 active:scale-98 active:bg-muted/50"
					>
						<Link href="/">Go home</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
