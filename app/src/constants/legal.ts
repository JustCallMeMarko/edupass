export const contactEmail = "contact@edupass.example";

export type LegalSectionContent = {
  sectionHeading: string;
  paragraph: string;
  bulletPoints?: string[];
  contactSubject?: string;
};

type LegalDocument = {
  documentTitle: string;
  documentSections: LegalSectionContent[];
  guidanceLink?: { href: string; label: string };
};

export const lastUpdated = { dateTime: "2026-12-03", label: "3 December 2026" };

export type LegalDocumentType = "terms" | "privacy";

export const legalDocuments: Record<LegalDocumentType, LegalDocument> = {
  terms: {
    documentTitle: "Terms and Conditions",
    documentSections: [
      {
        sectionHeading: "Acceptance of Terms",
        paragraph:
          "These terms apply to the EduPass website. By using EduPass, you agree to follow these terms and applicable laws. If you disagree with the terms, discontinue use of EduPass.",
      },
      {
        sectionHeading: "Data Privacy and Classroom Records",
        paragraph:
          "The Privacy Policy explains how EduPass handles personal information. Submit classroom records only through features your school authorizes. Processing personal information requires a lawful basis under the Philippine Data Privacy Act of 2012.",
      },
      {
        sectionHeading: "Intellectual Property Rights",
        paragraph:
          "You may use EduPass for personal or educational evaluation. Ownership of EduPass materials and third-party materials remains with their respective rights holders. Separate licenses govern any material released under those licenses.",
      },
      {
        sectionHeading: "User Obligations and Conduct",
        paragraph:
          "Use EduPass lawfully and respect the rights of others. You agree to avoid the following conduct:",
        bulletPoints: [
          "Impersonating others or accessing accounts, systems, or classroom records without authorization.",
          "Submitting or disclosing another person’s personal information without authorization.",
          "Interfering with the site, its security controls, or any school assessment process.",
        ],
      },
      {
        sectionHeading: "Availability and Limitation of Liability",
        paragraph:
          "EduPass is provided as available. Available features vary by school. Follow your institution’s procedures for attendance and assessments. Any limits on liability apply only to the extent permitted by law.",
      },
      {
        sectionHeading: "Suspension and Termination",
        paragraph:
          "Access to EduPass may be restricted or suspended for misuse, security issues, or changes to the project. You may stop using EduPass at any time.",
      },
      {
        sectionHeading: "Governing Law",
        paragraph:
          "These terms are governed by the laws of the Republic of the Philippines. Any dispute is subject to the applicable rules on jurisdiction and venue.",
      },
      {
        sectionHeading: "Contact Information",
        contactSubject: "EduPass Terms and Conditions inquiry",
        paragraph:
          "For questions about these terms, contact the EduPass development team through the channel where you received access to EduPass.",
      },
    ],
  },
  privacy: {
    documentTitle: "Privacy Policy",
    guidanceLink: {
      href: "https://privacy.gov.ph/the-data-privacy-act-and-its-irr/",
      label: "National Privacy Commission guidance",
    },
    documentSections: [
      {
        sectionHeading: "Introduction",
        paragraph:
          "This policy explains how EduPass handles personal information for classroom management under Republic Act No. 10173, the Philippine Data Privacy Act of 2012.",
      },
      {
        sectionHeading: "Information We Collect",
        paragraph:
          "The information processed through EduPass depends on the features your school enables. It may include:",
        bulletPoints: [
          "Account and school identifiers used to manage classroom access.",
          "RFID card identifiers, attendance timestamps, and related class records.",
          "Class rosters, seating assignments, and assessment or performance data used in classroom workflows.",
        ],
      },
      {
        sectionHeading: "How We Use Information",
        paragraph:
          "EduPass uses information from enabled features to manage access, record attendance, arrange exam seats, and organize classroom teams. The applicable privacy notice identifies the purpose and lawful basis for processing and explains any automated decisions that affect students.",
      },
      {
        sectionHeading: "Data Retention and Deletion",
        paragraph:
          "Retention depends on the type of record and the requirements that apply to the school using EduPass. The applicable privacy notice states the retention periods and how to request deletion or blocking where applicable.",
      },
      {
        sectionHeading: "Data Sharing and Disclosure",
        paragraph:
          "The applicable privacy notice identifies the school roles and service providers that may receive information, along with any other permitted disclosures.",
      },
      {
        sectionHeading: "Security Measures",
        paragraph:
          "Access classroom records only through authorized accounts and features. The applicable privacy notice describes the safeguards for classroom records and RFID identifiers.",
      },
      {
        sectionHeading: "Your Rights as a Data Subject",
        paragraph: "Where the Data Privacy Act applies, your rights may include:",
        bulletPoints: [
          "Being informed about how your personal data is processed.",
          "Accessing your personal data and requesting correction of inaccurate information.",
          "Objecting to processing or withdrawing consent where consent is the basis for processing.",
          "Requesting erasure or blocking where applicable and lodging a complaint with the National Privacy Commission.",
        ],
      },
      {
        sectionHeading: "Changes to This Policy",
        paragraph: "Updates will appear on this page with a revised last-updated date.",
      },
      {
        sectionHeading: "Contact Us",
        contactSubject: "EduPass Privacy Policy inquiry",
        paragraph:
          "For questions about EduPass, contact the development team through the channel where you received access. The applicable privacy notice identifies the personal information controller and the contact for privacy requests.",
      },
    ],
  },
};
