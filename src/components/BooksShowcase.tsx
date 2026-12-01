import Image from "next/image";

export interface BookItem {
  id: string;
  title: string;
  series: string;
  description: string;
  coverImage: string;
  href?: string;
}

export const DEFAULT_BOOKS: BookItem[] = [
  {
    id: "entra-interview-qa",
    title: "Microsoft Entra ID Interview Questions and Answers",
    series: "Platform Interview Series",
    description:
      "Scenario-led preparation across tenant architecture, Conditional Access, app registrations, PIM, and hybrid identity troubleshooting.",
    coverImage: "/brand/book-entra-interview.jpg",
  },
  {
    id: "iam-engineer-mastery",
    title: "IAM Engineer Interview Mastery",
    series: "Interview Mastery Series",
    description:
      "Structured technical scenarios for demonstrating architectural judgment, governance decisions, and engineering trade-offs in interviews.",
    coverImage: "/brand/book-iam-engineer-mastery.jpg",
  },
  {
    id: "iam-automation-in-practice",
    title: "IAM Automation in Practice",
    series: "Automation Resources",
    description:
      "Practical patterns for Joiner-Mover-Leaver provisioning, Microsoft Graph automation, PowerShell scripting, and auditable access workflows.",
    coverImage: "/brand/book-iam-automation.jpg",
  },
  {
    id: "click-by-click-entra-lab",
    title: "Click by Click: Entra ID Lab Guide",
    series: "Hands-on Lab Guide",
    description:
      "Step-by-step hands-on lab guide designed for building real identity security experience inside a Microsoft Entra ID test tenant.",
    coverImage: "/brand/book-entra-lab-guide.jpg",
  },
];

export function BooksShowcase({
  books = DEFAULT_BOOKS,
  selarUrl = "https://selar.com/m/TheIAMLab",
  showDescriptions = false,
}: {
  books?: BookItem[];
  selarUrl?: string;
  showDescriptions?: boolean;
}) {
  const safeSelarUrl = selarUrl?.trim() || "https://selar.com/m/TheIAMLab";
  const resolvedBooks = books.length > 0 ? books : DEFAULT_BOOKS;

  return (
    <div>
      {/* Mobile peek indicator */}
      <p className="mb-3 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
        <span>Swipe books to explore</span>
        <span aria-hidden="true">&rarr;</span>
      </p>

      {/* Desktop 4-col grid / Tablet 2-col grid / Mobile snap-scroll horizontal carousel */}
      <div className="-mx-5 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
        {resolvedBooks.map((book) => {
          const cardHref = book.href?.trim() || safeSelarUrl;
          return (
            <a
              key={book.id}
              href={cardHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-[76%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D89A43] hover:shadow-[0_14px_32px_rgba(11,20,36,0.08)] sm:w-[56%] md:w-auto md:shrink"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#0B1424]">
                <Image
                  src={book.coverImage}
                  alt={book.title}
                  fill
                  sizes="(max-width: 767px) 76vw, (max-width: 1023px) 46vw, 24vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#B07424] uppercase">
                    {book.series}
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug text-[#0B1424] group-hover:text-[#14243B]">
                    {book.title}
                  </h3>
                  {showDescriptions && book.description && (
                    <p className="mt-2 text-xs leading-relaxed text-[#718096]">
                      {book.description}
                    </p>
                  )}
                </div>

                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1424] transition-colors group-hover:text-[#B07424]">
                  View on Selar <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
