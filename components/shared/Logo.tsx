import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <svg viewBox="0 0 36 20" className="h-5 w-9" aria-hidden="true">
        <clipPath id="logo-window">
          <rect width="36" height="20" rx="10" />
        </clipPath>
        <g clipPath="url(#logo-window)">
          <rect width="36" height="20" className="fill-primary" />
          <path d="M0 20 13 7l6 6 5-4 12 11z" fill="white" />
        </g>
      </svg>
      <span className="font-wide text-base font-bold tracking-tight max-[380px]:sr-only">
        AI Travel Planner
      </span>
    </Link>
  );
};

export default Logo;
