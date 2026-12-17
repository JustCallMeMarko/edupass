import { Button } from "@/components/ui/button";

export function GoogleAuthButton({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="relative h-15 w-full cursor-pointer rounded-full border-[#000] bg-white pr-4 pl-12 text-base font-semibold hover:bg-black/5 sm:text-xl"
      onClick={onClick}
    >
      <svg aria-hidden="true" className="absolute left-4 size-6 sm:left-8" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3a7.2 7.2 0 0 1-10.77-3.82H1.28v3.1A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.29 14.26a7.22 7.22 0 0 1 0-4.52v-3.1H1.28a12 12 0 0 0 0 10.72Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.77c1.76 0 3.34.6 4.58 1.8l3.43-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.28 6.64l4.01 3.1A7.16 7.16 0 0 1 12 4.77Z"
        />
      </svg>
      {children}
    </Button>
  );
}
