import { ArrowLeft } from "lucide-react";
import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import eduPassLogo from "../assets/Logo.svg";

type LegalSection = { title: string; body: string; items?: string[] };

const legalPages: Record<"terms" | "privacy", { title: string; sections: LegalSection[] }> = {
  terms: {
    title: "Terms and Conditions",
    sections: [
      {
        title: "Acceptance of Terms",
        body: "These terms apply to the EduPass website. By using EduPass, you agree to follow these terms and applicable laws. If you disagree with the terms, discontinue use of EduPass.",
      },
      {
        title: "Data Privacy and Classroom Records",
        body: "The Privacy Policy explains how EduPass handles personal information. Submit classroom records only through features your school authorizes. Processing personal information requires a lawful basis under the Philippine Data Privacy Act of 2012.",
      },
      {
        title: "Intellectual Property Rights",
        body: "You may use EduPass for personal or educational evaluation. Ownership of EduPass materials and third-party materials remains with their respective rights holders. Separate licenses govern any material released under those licenses.",
      },
      {
        title: "User Obligations and Conduct",
        body: "Use EduPass lawfully and respect the rights of others. You agree to avoid the following conduct:",
        items: [
          "Impersonating others or accessing accounts, systems, or classroom records without authorization.",
          "Submitting or disclosing another person’s personal information without authorization.",
          "Interfering with the site, its security controls, or any school assessment process.",
        ],
      },
      {
        title: "Availability and Limitation of Liability",
        body: "EduPass is provided as available. Available features vary by school. Follow your institution’s procedures for attendance and assessments. Any limits on liability apply only to the extent permitted by law.",
      },
      {
        title: "Suspension and Termination",
        body: "Access to EduPass may be restricted or suspended for misuse, security issues, or changes to the project. You may stop using EduPass at any time.",
      },
      {
        title: "Governing Law",
        body: "These terms are governed by the laws of the Republic of the Philippines. Any dispute is subject to the applicable rules on jurisdiction and venue.",
      },
      {
        title: "Contact Information",
        body: "For questions about these terms, contact the EduPass development team through the channel where you received access to EduPass.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        title: "Introduction",
        body: "This policy explains how EduPass handles personal information for classroom management under Republic Act No. 10173, the Philippine Data Privacy Act of 2012.",
      },
      {
        title: "Information We Collect",
        body: "The information processed through EduPass depends on the features your school enables. It may include:",
        items: [
          "Account and school identifiers used to manage classroom access.",
          "RFID card identifiers, attendance timestamps, and related class records.",
          "Class rosters, seating assignments, and assessment or performance data used in classroom workflows.",
        ],
      },
      {
        title: "How We Use Information",
        body: "EduPass uses information from enabled features to manage access, record attendance, arrange exam seats, and organize classroom teams. The applicable privacy notice identifies the purpose and lawful basis for processing and explains any automated decisions that affect students.",
      },
      {
        title: "Data Retention and Deletion",
        body: "Retention depends on the type of record and the requirements that apply to the school using EduPass. The applicable privacy notice states the retention periods and how to request deletion or blocking where applicable.",
      },
      {
        title: "Data Sharing and Disclosure",
        body: "The applicable privacy notice identifies the school roles and service providers that may receive information, along with any other permitted disclosures.",
      },
      {
        title: "Security Measures",
        body: "Access classroom records only through authorized accounts and features. The applicable privacy notice describes the safeguards for classroom records and RFID identifiers.",
      },
      {
        title: "Your Rights as a Data Subject",
        body: "Where the Data Privacy Act applies, your rights may include:",
        items: [
          "Being informed about how your personal data is processed.",
          "Accessing your personal data and requesting correction of inaccurate information.",
          "Objecting to processing or withdrawing consent where consent is the basis for processing.",
          "Requesting erasure or blocking where applicable and lodging a complaint with the National Privacy Commission.",
        ],
      },
      {
        title: "Changes to This Policy",
        body: "Updates will appear on this page with a revised last-updated date.",
      },
      {
        title: "Contact Us",
        body: "For questions about EduPass, contact the development team through the channel where you received access. The applicable privacy notice identifies the personal information controller and the contact for privacy requests.",
      },
    ],
  },
};

export default function Legal({ page }: { page: keyof typeof legalPages }) {
  const { title, sections } = legalPages[page];

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  return (
    <div className="min-h-svh bg-white text-black">
      <header>
        <div className="mx-auto flex max-w-240 items-center px-5 pt-4 sm:px-10 sm:pt-6">
          <Link
            to="/"
            aria-label="EduPass home"
            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <img
              src={eduPassLogo}
              alt=""
              className="size-14 object-contain brightness-0 sm:size-16"
            />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-240 px-5 pt-6 pb-10 sm:px-10 sm:pt-9 sm:pb-14">
        <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.05em]">
          {title}
        </h1>
        <p className="mt-4 text-sm text-black/70 sm:text-base">
          Last updated <time dateTime="2026-12-03">3 December 2026</time>
        </p>

        <div className="mt-7 space-y-6 sm:mt-9 sm:space-y-8">
          {sections.map(({ title: heading, body, items }) => (
            <section key={heading}>
              <h2 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                {heading}
              </h2>
              <p className="mt-3 leading-relaxed text-black/85 sm:text-lg">{body}</p>
              {items && (
                <ul className="mt-3 list-outside list-disc space-y-2 pl-6 leading-relaxed text-black/85 sm:text-lg">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {page === "privacy" && (
            <a
              className="inline-block rounded-sm text-sm font-semibold text-red underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
              href="https://privacy.gov.ph/the-data-privacy-act-and-its-irr/"
            >
              National Privacy Commission guidance
            </a>
          )}
        </div>
        <Button
          nativeButton={false}
          render={<Link to="/" />}
          onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
          className="mt-10 h-11 bg-black px-6 text-white hover:bg-black/85"
        >
          <ArrowLeft aria-hidden="true" />
          Return to home
        </Button>
      </main>
    </div>
  );
}
