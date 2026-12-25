"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { LuCheck } from "react-icons/lu";

export function SectionHeading({
	id,
	number,
	title,
}: {
	id: string;
	number: string;
	title: string;
}) {
	const [copied, setCopied] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	const handleClick = () => {
		if (typeof window === "undefined" || !navigator.clipboard) return;
		const url = `${window.location.origin}${window.location.pathname}#${id}`;
		navigator.clipboard
			.writeText(url)
			.then(() => {
				setCopied(true);
				if (timeoutRef.current) clearTimeout(timeoutRef.current);
				timeoutRef.current = setTimeout(() => setCopied(false), 1400);
			})
			.catch(() => {});
	};

	return (
		<div className="flex items-center gap-3.5">
			<h2 className="font-bold text-foreground text-lg tracking-tight sm:text-xl">{title}</h2>
			<a
				href={`#${id}`}
				onClick={handleClick}
				title={copied ? "URL copied" : `Copy URL for ${title}`}
				className={cn(
					"relative order-first inline-flex size-6 shrink-0 items-center justify-center border font-mono font-normal text-xs transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
					"group-target/section:border-primary group-target/section:bg-primary/10 group-target/section:text-primary",
					copied
						? "border-primary bg-primary/10 text-primary"
						: "border-border/80 bg-card text-muted-foreground hover:border-primary/60 hover:text-primary active:scale-95 active:border-primary/60 active:text-primary",
				)}
			>
				<span className="sr-only">Copy URL for {title}</span>
				{copied ? (
					<LuCheck aria-hidden="true" className="size-3.5" />
				) : (
					<span aria-hidden="true">{number}</span>
				)}
			</a>
			<span role="status" aria-live="polite" className="sr-only">
				{copied ? "Section URL copied" : ""}
			</span>
		</div>
	);
}
