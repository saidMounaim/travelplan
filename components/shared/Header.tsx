import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import UserMenu from "./UserMenu";
import Logo from "./Logo";
import { getCurrentUser } from "@/lib/actions/user.actions";

const navLink =
  "hidden rounded-full px-3 py-2 text-sm font-medium hover:text-primary md:block";

const Header = async () => {
  const currentUser = await getCurrentUser();
  const credit = currentUser?.credit ?? 0;

  return (
    <header className="mx-auto flex w-full max-w-[90rem] h-20 items-center justify-between gap-4 px-5 md:px-10">
      <Logo />
      <nav className="flex items-center gap-2">
        <SignedOut>
          <Link href="/#how-it-works" className={navLink}>
            How it works
          </Link>
          <Button asChild>
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </SignedOut>
        <SignedIn>
          <Link href="/my-trip" className={navLink}>
            My trips
          </Link>
          <Link href="/create-trip" className={navLink}>
            New trip
          </Link>
          <p className="mx-2 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground">
            {credit} {credit === 1 ? "credit" : "credits"}
          </p>
          <UserMenu />
        </SignedIn>
      </nav>
    </header>
  );
};

export default Header;
