import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

export async function Footer() {
	"use cache";
	cacheLife("days");

	return (
		<footer className="border-border/80 border-t bg-background">
			<div className="mx-auto max-w-5xl px-6 pt-14 pb-10">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-12">
					<div className="md:col-span-4">
						<Link href="/" className="inline-flex items-center gap-2.5" aria-label="Kyo home">
							<Image
								src="/logo.jpg"
								alt="Kyo"
								width={32}
								height={32}
								className="size-8 rounded-full object-cover ring-1 ring-foreground/10"
							/>
							<span className="font-bold text-base text-foreground tracking-tight">Kyo</span>
						</Link>
						<p className="mt-4 max-w-60 text-muted-foreground text-sm leading-relaxed">
							The ultimate Discord music experience. High quality, fast, and reliable.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-x-8 gap-y-10 md:col-span-6 md:col-start-7">
						<div>
							<h2 className="font-semibold text-muted-foreground/75 text-xs uppercase tracking-[0.12em]">
								Connect
							</h2>
							<ul className="mt-3 space-y-1">
								<li>
									<Link
										href="/discord"
										prefetch={false}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex py-1.5 text-foreground/85 text-sm transition-colors duration-200 hover:text-primary active:text-primary"
									>
										Discord
									</Link>
								</li>
								<li>
									<Link
										href="/vote"
										prefetch={false}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex py-1.5 text-foreground/85 text-sm transition-colors duration-200 hover:text-primary active:text-primary"
									>
										Top.gg
									</Link>
								</li>
							</ul>
						</div>

						<div>
							<h2 className="font-semibold text-muted-foreground/75 text-xs uppercase tracking-[0.12em]">
								Legal
							</h2>
							<ul className="mt-3 space-y-1">
								<li>
									<Link
										href="/privacy"
										className="inline-flex py-1.5 text-foreground/85 text-sm transition-colors duration-200 hover:text-primary active:text-primary"
									>
										Privacy Policy
									</Link>
								</li>
								<li>
									<Link
										href="/terms"
										className="inline-flex py-1.5 text-foreground/85 text-sm transition-colors duration-200 hover:text-primary active:text-primary"
									>
										Terms of Service
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>

				<div className="mt-14 flex flex-col items-start justify-between gap-2 border-border/80 border-t pt-6 text-muted-foreground text-xs sm:flex-row sm:items-center">
					<p>Copyright &copy; {new Date().getFullYear()} Kyo. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}
