import { ArrowLeft } from "lucide-react";
import { useLayoutEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ADMIN_ROUTES, PROFESSOR_ROUTES, ROUTES, STUDENT_ROUTES } from "@/constants/routes";
import eduPassLogo from "../assets/Logo.svg";

import {
  contactEmail,
  lastUpdated,
  legalDocuments,
  type LegalDocumentType,
  type LegalSectionContent,
} from "@/constants/legal";

const settingsPaths = new Set<string>([
  STUDENT_ROUTES.SETTINGS,
  PROFESSOR_ROUTES.SETTINGS,
  ADMIN_ROUTES.SETTINGS,
]);

function scrollToPageTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

export default function Legal({ page }: { page: LegalDocumentType }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { documentTitle, documentSections, guidanceLink } = legalDocuments[page];

  useLayoutEffect(scrollToPageTop, [page]);

  function goBack() {
    if (window.history.state?.idx > 0) {
      void navigate(-1);
      return;
    }

    const from = searchParams.get("from");
    if (from === ROUTES.SIGNUP) {
      window.close();
      if (!window.closed) void navigate(ROUTES.SIGNUP, { replace: true });
      return;
    }

    void navigate(from && settingsPaths.has(from) ? from : ROUTES.HOME, { replace: true });
  }

  return (
    <div className="min-h-svh bg-white text-black">
      <header className="mx-auto flex max-w-240 items-center px-5 pt-4 sm:px-10 sm:pt-6">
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
      </header>

      <main className="mx-auto max-w-240 px-5 pt-6 pb-10 sm:px-10 sm:pt-9 sm:pb-14">
        <h1 className="title text-balance">{documentTitle}</h1>
        <p className="mt-4 text-sm text-black/70 sm:text-base">
          Last updated <time dateTime={lastUpdated.dateTime}>{lastUpdated.label}</time>
        </p>

        <div className="mt-7 space-y-6 sm:mt-9 sm:space-y-8">
          {documentSections.map((section) => (
            <LegalSection key={section.sectionHeading} {...section} />
          ))}

          {guidanceLink && (
            <a
              href={guidanceLink.href}
              className="inline-block rounded-sm text-sm font-semibold text-red underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
            >
              {guidanceLink.label}
            </a>
          )}
        </div>

        <Button
          type="button"
          onClick={goBack}
          className="mt-10 h-11 bg-black px-6 text-white hover:bg-black/85"
        >
          <ArrowLeft aria-hidden="true" />
          Back
        </Button>
      </main>
    </div>
  );
}

function LegalSection({
  sectionHeading,
  paragraph,
  bulletPoints,
  contactSubject,
}: LegalSectionContent) {
  return (
    <section>
      <h2 className="heading text-balance">{sectionHeading}</h2>
      <p className="body mt-3">{paragraph}</p>
      {contactSubject && contactEmail && (
        <a
          href={`mailto:${contactEmail}?subject=${encodeURIComponent(contactSubject)}`}
          className="body mt-2 block w-fit max-w-full rounded-sm wrap-anywhere font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {contactEmail}
        </a>
      )}
      {bulletPoints && (
        <ul className="body mt-3 list-outside list-disc space-y-2 pl-6">
          {bulletPoints.map((bulletPoint) => (
            <li key={bulletPoint}>{bulletPoint}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
