import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/legal/section-anchor";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description: "Learn how Kyo handles your data and protects your privacy.",
	alternates: {
		canonical: "/privacy",
	},
	openGraph: {
		title: "Privacy Policy | Kyo",
		description: "Learn how Kyo handles your data and protects your privacy.",
		url: "/privacy",
	},
};

export default function Privacy() {
	return (
		<section className="py-20 md:py-28">
			<div className="mx-auto max-w-3xl px-6">
				<article>
					<header className="animate-home-fade-up mb-12">
						<span className="font-semibold text-muted-foreground/75 text-xs uppercase tracking-[0.22em]">
							Legal
						</span>
						<h1 className="mt-3 font-bold text-4xl text-foreground tracking-[-0.03em] sm:text-5xl">
							Your data, protected.
						</h1>
						<p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
							We believe privacy matters. Kyo collects the bare minimum needed to function — nothing
							more, nothing personal.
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
								This Privacy Policy applies to Kyo (&quot;us&quot;, &quot;we&quot;, &quot;our&quot;,
								or the &quot;Service&quot;). It explains what information Kyo collects when you use
								it, why it is collected, who can see it, and what choices you have. By using Kyo,
								you agree to the practices described here. Kyo does not collect your email address,
								IP address, real name, or any payment information.
							</p>
						</section>

						<section
							id="who-controls-your-data"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="who-controls-your-data"
								number="02"
								title="Who Controls Your Data"
							/>
							<p>
								Kyo&apos;s developer is only responsible for the data stored directly by Kyo, not
								for Discord or any third-party service. If you have questions or requests about your
								data, reach out through our official Discord support server.
							</p>
						</section>

						<section
							id="information-we-collect"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="information-we-collect"
								number="03"
								title="Information We Collect"
							/>
							<p>We only collect what&apos;s needed to run the Service:</p>
							<ul className="list-disc space-y-3 pl-5 marker:text-muted-foreground/60">
								<li>
									<span className="font-medium text-foreground">Server Settings</span> — Your
									server&apos;s ID, command prefix, configured log channel, and default playback
									settings (music source and volume), so your setup stays saved.
								</li>
								<li>
									<span className="font-medium text-foreground">Account Data</span> — Your Discord
									user ID and the date you first used Kyo.
								</li>
								<li>
									<span className="font-medium text-foreground">Listening Activity</span> — The
									songs you play, the server they were played in, and when you played them. This is
									used to build stats, top tracks, and rankings.
								</li>
								<li>
									<span className="font-medium text-foreground">Playlists &amp; Liked Songs</span> —
									The names of playlists you create and the tracks saved in them, including songs
									you mark as liked.
								</li>
								<li>
									<span className="font-medium text-foreground">Usage Records</span> — A record of
									what actions are performed, by whom, and where, kept for debugging and monitoring
									the Service.
								</li>
							</ul>
							<p>
								We do not collect voice audio, private messages, or any data beyond what&apos;s
								listed above.
							</p>
						</section>

						<section
							id="why-we-collect-it"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="why-we-collect-it" number="04" title="Why We Collect It" />
							<p>Your data is used only to:</p>
							<ul className="list-disc space-y-3 pl-5 marker:text-muted-foreground/60">
								<li>
									Keep your server settings, playlists, and liked songs working correctly over time.
								</li>
								<li>
									Show your listening history, top tracks, play counts, and rankings when you or
									others look up this information.
								</li>
								<li>
									Detect and fix bugs, monitor performance, and keep the Service stable and
									reliable.
								</li>
								<li>Prevent abuse and enforce our Terms of Service.</li>
							</ul>
							<p>
								We do not sell your data, use it for advertising, or share it with data brokers.
							</p>
						</section>

						<section
							id="visibility-to-other-users"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="visibility-to-other-users"
								number="05"
								title="Visibility to Other Users"
							/>
							<p>
								Some information isn&apos;t private between you and us. Anyone in a shared server
								can look up your top track, total plays, and rank, and aggregate listening numbers
								are visible to everyone. If you&apos;d prefer your activity not be visible this way,
								contact our support team and we&apos;ll look into it.
							</p>
						</section>

						<section
							id="sharing-with-third-parties"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="sharing-with-third-parties"
								number="06"
								title="Sharing With Third Parties"
							/>
							<p>
								Kyo operates through Discord and connects to third-party services to fulfill your
								playback requests. Neither Kyo nor its developer owns, controls, or is responsible
								for Discord or any third-party service, their streams, or how they handle data —
								please check their own privacy policies. We do not sell your data or share it with
								advertisers or analytics companies.
							</p>
						</section>

						<section
							id="data-retention"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="data-retention" number="07" title="Data Retention" />
							<p>
								We keep your data for as long as you actively use the Service. Listening history,
								playlists, and settings are retained to keep features working, and are deleted upon
								request. Records used for debugging are kept only as long as necessary and are not
								stored indefinitely.
							</p>
						</section>

						<section
							id="data-security"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="data-security" number="08" title="Data Security" />
							<p>
								We take reasonable steps to protect the data we hold from unauthorized access, loss,
								or misuse. However, no system is completely secure, and we can&apos;t guarantee
								absolute protection.
							</p>
						</section>

						<section
							id="childrens-privacy"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading id="childrens-privacy" number="09" title="Children's Privacy" />
							<p>
								Kyo is intended for use in accordance with Discord&apos;s own age requirements. We
								do not knowingly collect data from children below the age required by Discord&apos;s
								Terms of Service. If you believe a child has provided data to us, contact us and we
								will take appropriate action.
							</p>
						</section>

						<section
							id="your-rights-and-choices"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="your-rights-and-choices"
								number="10"
								title="Your Rights and Choices"
							/>
							<p>You have the right to:</p>
							<ul className="list-disc space-y-3 pl-5 marker:text-muted-foreground/60">
								<li>Request access to the data we hold about you.</li>
								<li>Request correction of inaccurate data.</li>
								<li>
									Request deletion of your data, including listening history, playlists, and liked
									songs.
								</li>
								<li>Object to certain uses of your data.</li>
							</ul>
							<p>
								To exercise any of these rights, reach out through our official Discord support
								server linked below. We may ask you to verify your Discord account before processing
								the request.
							</p>
						</section>

						<section
							id="changes-to-this-policy"
							className="scroll-reveal group/section scroll-mt-24 space-y-4 border-border/70 border-b pb-10"
						>
							<SectionHeading
								id="changes-to-this-policy"
								number="11"
								title="Changes to This Policy"
							/>
							<p>
								We may update this Privacy Policy from time to time. Changes will be reflected by
								updating the &quot;Last updated&quot; date at the top of this page. Continued use of
								the Service after changes means you accept the updated policy.
							</p>
						</section>

						<section id="contact-us" className="scroll-reveal group/section scroll-mt-24 space-y-4">
							<SectionHeading id="contact-us" number="12" title="Contact Us" />
							<p>
								Questions about this policy? Reach out through our official Discord support server
								and we&apos;ll help.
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
