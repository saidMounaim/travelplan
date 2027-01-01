import Image from "next/image";
import Logo from "@/components/shared/Logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col">
        <div className="flex h-20 items-center px-5 md:px-10">
          <Logo />
        </div>
        <main className="flex flex-1 items-center justify-center px-5 pb-20">
          {children}
        </main>
      </div>
      <div className="relative m-5 hidden overflow-hidden rounded-[3rem] lg:block">
        <Image
          src="/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover object-[20%_center]"
        />
      </div>
    </div>
  );
}
