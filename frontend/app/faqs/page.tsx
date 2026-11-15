import Link from "next/link";
import Navbar from "@/components/Navbar";

import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";

import SectionHeading from "@/components/SectionHeading";
import SiteFooter from "@/components/SiteFooter";
import { site, waLink } from "@/lib/site";
import ContactCta from "@/components/ContactCta";


const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A82020]";


export default function FAQS() {

    return (

        <>

            <Navbar />

            <section id="faq" className="scroll-mt-20 bg-white py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-28">
                                <SectionHeading
                                    eyebrow="FAQ"
                                    title="Pertanyaan yang sering diajukan."
                                    accent="sering diajukan."
                                    description="Belum menemukan jawabannya? Tim kami siap membantu."
                                    titleId="faq-title"
                                />

                                <Link
                                    href={waLink(
                                        "Halo CV Win Teknik Mandiri, saya ingin bertanya mengenai layanan AC."
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#A82020] ${focusRing}`}
                                >
                                    Tanya langsung
                                    <ArrowUpRight
                                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-8">
                            <FaqAccordion />
                        </div>
                    </div>
                </div>
            </section>

            <ContactCta />

            <SiteFooter activeHref="/faqs" />

        </>

    );
}


