import Image from "next/image";

export default function FrontendLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center bg-[#F7F6F2] px-6 py-12"
    >
      <div className="relative mb-4 h-12 w-12 overflow-hidden rounded-[10px] bg-white p-1.5 shadow-md ring-1 ring-slate-200">
        <Image
          src="/brand/the-iam-lab-logo.png"
          alt="The IAM Lab"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      <div
        className="mb-4 h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#D89A43]"
        aria-hidden="true"
      />
      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#718096] uppercase">
        Loading The IAM Lab...
      </span>
    </div>
  );
}
