import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/legal/section-anchor";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Terms of Service",
	description: "Terms and conditions for using Kyo, the Discord music bot.",
	alternates: {
		canonical: "/terms",
	},
	openGraph: {
		title: "Terms of Service | Kyo",
		description: "Terms and conditions for using Kyo, the Discord music bot.",
		url: "/terms",
	},
};

export default function Terms() {
	return (
		<section className="py-20 md:py-28">
			<div className="mx-auto max-w-3xl px-6">
				<article>
					<header className="animate-home-fade-up mb-12">
						<span className="font-semibold text-muted-foreground/75 text-xs uppercase tracking-[0.22em]">
							Legal
						</span>
						<h1 className="mt-3 font-bold text-4xl text-foreground tracking-[-0.03em] sm:text-5xl">
							Fair use, clear rules.
						</h1>
						<p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
							By inviting Kyo to your server, you agree to these terms. They&apos;re here to keep
							things fair for everyone.
						</p>
						<div className="mt-8 flex items-center gap-3">
							<span aria-hidden="true" className="h-px min-w-16 flex-1 bg-border" />
							<p className="shrink-0 font-mono text-[11px] text-muted-foreground/75 sm:text-xs">
								Last updated: 25 Dec 2026
							</p>
						</div>
					</header>

					<div className="space-y-10 text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
						<section
							id="introduction"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="introduction" number="01" title="Introduction" />
							<p>
								Please read these Terms of Service (&quot;Terms&quot;) carefully before using Kyo
								(the &quot;Service&quot;). By inviting or using Kyo, you agree to be bound by these
								Terms. If you do not agree, do not use the Service.
							</p>
						</section>

						<section
							id="eligibility"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="eligibility" number="02" title="Eligibility" />
							<p>
								You must meet Discord&apos;s own minimum age and account requirements to use Kyo. By
								using the Service, you confirm that you meet these requirements and that your use
								complies with Discord&apos;s Terms of Service and Community Guidelines.
							</p>
						</section>

						<section
							id="acceptable-use"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="acceptable-use" number="03" title="Acceptable Use" />
							<p>
								You agree not to misuse, or attempt to misuse, the Service. Prohibited behavior
								includes, but is not limited to:
							</p>
							<ul className="list-disc space-y-3 pl-5 marker:text-muted-foreground/60">
								<li>
									<span className="font-medium text-foreground">Abuse</span> — Spamming actions,
									bypassing rate limits or cooldowns, or otherwise degrading the Service for others.
								</li>
								<li>
									<span className="font-medium text-foreground">Harmful Activity</span> — Using Kyo
									to harass, defraud, threaten, or harm others.
								</li>
								<li>
									<span className="font-medium text-foreground">Automation &amp; Manipulation</span>{" "}
									— Running unauthorized scripts, self-bots, or artificially inflating listening
									stats or rankings.
								</li>
								<li>
									<span className="font-medium text-foreground">Exploits</span> — Attempting to
									exploit bugs or vulnerabilities in the Service instead of reporting them.
								</li>
							</ul>
							<p>
								Violations may result in a warning, temporary suspension, or permanent ban from the
								Service, at our discretion.
							</p>
						</section>

						<section
							id="third-party-content"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="third-party-content" number="04" title="Third-Party Content" />
							<p>
								Kyo plays music by connecting to third-party services based on user requests.
								Neither Kyo nor its developer owns, hosts, controls, or is affiliated with any
								third-party service or stream, including Discord. We have no responsibility for
								third-party content or streams — you are solely responsible for what you request and
								for following those services&apos; terms.
							</p>
						</section>

						<section
							id="intellectual-property"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="intellectual-property"
								number="05"
								title="Intellectual Property"
							/>
							<p>
								The Kyo name, logo, and Service (excluding any third-party services or content)
								belong to its developer. You may not copy, modify, reverse-engineer, or redistribute
								the Service without permission.
							</p>
						</section>

						<section
							id="service-availability"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="service-availability" number="06" title="Service Availability" />
							<p>
								We strive to keep the Service online but do not guarantee uninterrupted, error-free,
								or continuous access. We reserve the right to modify, suspend, or discontinue the
								Service — in whole or in part — at any time, with or without notice.
							</p>
						</section>

						<section
							id="termination"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="termination" number="07" title="Termination" />
							<p>
								We may suspend or terminate your access to the Service, or remove Kyo from your
								server, at any time if we believe these Terms have been violated, without prior
								notice.
							</p>
						</section>

						<section
							id="disclaimer-of-warranties"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="disclaimer-of-warranties"
								number="08"
								title="Disclaimer of Warranties"
							/>
							<p>
								The Service is provided &quot;as is&quot; and &quot;as available,&quot; without
								warranties of any kind, express or implied, including fitness for a particular
								purpose, non-infringement, or uninterrupted access to third-party services.
							</p>
						</section>

						<section
							id="limitation-of-liability"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="limitation-of-liability"
								number="09"
								title="Limitation of Liability"
							/>
							<p>
								To the maximum extent permitted by law, neither Kyo nor its developer shall be
								liable for any indirect, incidental, special, consequential, or punitive damages —
								including loss of data, playlists, or issues caused by third-party services or
								streams — arising from your use of or inability to use the Service.
							</p>
						</section>

						<section
							id="changes-to-these-terms"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="changes-to-these-terms"
								number="10"
								title="Changes to These Terms"
							/>
							<p>
								We may update these Terms from time to time. Changes take effect once posted,
								reflected by the &quot;Last updated&quot; date. Continuing to use the Service after
								changes means you accept the updated Terms.
							</p>
						</section>

						<section id="contact-us" className="scroll-reveal group/section scroll-mt-24 space-y-4">
							<SectionHeading id="contact-us" number="11" title="Contact Us" />
							<p>
								Have a question about these Terms? Join our Discord support server and our team will
								be glad to help.
							</p>
							<div className="pt-2">
								<Button
									asChild
									className="hover-lift h-10 rounded-none bg-primary px-5 font-semibold text-primary-foreground text-sm hover:bg-primary/90 active:scale-98 active:bg-primary/90"
								>
									<Link href="/discord" prefetch={false} target="_blank" rel="noopener noreferrer">
										Contact Support
									</Link>
								</Button>
							</div>
						</section>
					</div>
				</article>
			</div>
		</section>
	);
}
