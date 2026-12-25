"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export type FAQItem = {
	question: string;
	answer: string;
};

export function HomeFAQ({ items }: { items: FAQItem[] }) {
	const [openQuestion, setOpenQuestion] = useState<string | null>(null);

	return (
		<div className="space-y-2">
			{items.map((item) => {
				const isOpen = openQuestion === item.question;

				return (
					<Collapsible
						key={item.question}
						open={isOpen}
						onOpenChange={(nextOpen) => setOpenQuestion(nextOpen ? item.question : null)}
						className="hover-lift border border-border/80 bg-background hover:border-primary/35"
					>
						<CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6">
							<span
								className={`font-medium text-sm tracking-tight transition-colors duration-200 sm:text-[15px] ${
									isOpen
										? "text-primary"
										: "text-foreground group-hover:text-primary group-active:text-primary"
								}`}
							>
								{item.question}
							</span>
							<LuChevronDown
								aria-hidden="true"
								className={`size-4 shrink-0 transition-transform duration-200 ${
									isOpen
										? "rotate-180 text-primary"
										: "text-muted-foreground group-hover:text-primary group-active:text-primary"
								}`}
							/>
						</CollapsibleTrigger>
						<CollapsibleContent className="overflow-hidden data-closed:animate-collapsible-up data-open:animate-collapsible-down">
							<p className="px-5 pb-4 text-muted-foreground text-sm leading-relaxed sm:px-6">
								{item.answer}
							</p>
						</CollapsibleContent>
					</Collapsible>
				);
			})}
		</div>
	);
}
