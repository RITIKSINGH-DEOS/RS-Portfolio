"use client";

import { usePathname } from "next/navigation";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { AIChatTrigger } from "@/components/ai-chat-trigger";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "/") {
      if (pathname === "/") {
        e.preventDefault();
        if (typeof window !== "undefined" && window.location.hash) {
          window.history.replaceState(null, "", "/");
        }

        const lenis = (
          window as unknown as {
            __lenis?: {
              scrollTo: (
                target: number | string | HTMLElement,
                options?: { duration?: number }
              ) => void;
            };
          }
        ).__lenis;

        if (lenis && typeof lenis.scrollTo === "function") {
          lenis.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }
      }
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-2 sm:bottom-3 z-50 mx-auto flex justify-center items-center py-2 sm:py-3">
      <Dock className="z-50 pointer-events-auto relative mx-auto flex h-14 items-center px-2 rounded-full bg-background border border-red-500/40 dark:border-blue-500/40 shadow-[0_0_22px_rgba(220,38,38,0.38),0_0_14px_rgba(37,99,235,0.32),0_4px_16px_rgba(0,0,0,0.09)] dark:shadow-[0_0_26px_rgba(220,38,38,0.55),0_0_18px_rgba(37,99,235,0.5)] hover:shadow-[0_0_32px_rgba(220,38,38,0.7),0_0_22px_rgba(37,99,235,0.6)] hover:border-red-500/60 dark:hover:border-blue-400/60 transition-[background-color,border-color,box-shadow] duration-300">
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  scroll={item.href === "/" ? false : true}
                  aria-label={item.label}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-10 rounded-full text-foreground/80 group-hover/dock-icon:text-red-500 dark:group-hover/dock-icon:text-blue-400 group-hover/dock-icon:bg-gradient-to-tr group-hover/dock-icon:from-red-500/20 group-hover/dock-icon:to-blue-500/20 group-hover/dock-icon:shadow-[0_0_16px_rgba(220,38,38,0.5)] transition-all duration-200"
                  )}
                >
                  <item.icon className="size-4 transition-transform duration-200 group-hover/dock-icon:scale-125" />
                </Link>
              </TooltipTrigger>
              <TooltipContent className="hidden sm:block border border-red-500/30 bg-background text-foreground shadow-[0_4px_16px_rgba(220,38,38,0.25)]">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-2/3 my-auto w-[1.5px] bg-gradient-to-b from-red-500/60 via-blue-500/60 to-red-500/60 transition-all duration-300 group-hover/dock:scale-y-110 group-hover/dock:opacity-90" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    aria-label={name}
                    {...(social.url.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-10 rounded-full text-foreground/80 group-hover/dock-icon:text-red-500 dark:group-hover/dock-icon:text-blue-400 group-hover/dock-icon:bg-gradient-to-tr group-hover/dock-icon:from-red-500/20 group-hover/dock-icon:to-blue-500/20 group-hover/dock-icon:shadow-[0_0_16px_rgba(220,38,38,0.5)] transition-all duration-200"
                    )}
                  >
                    <social.icon className="size-4 transition-transform duration-200 group-hover/dock-icon:scale-125" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="hidden sm:block border border-blue-500/30 bg-background text-foreground shadow-[0_4px_16px_rgba(37,99,235,0.25)]">
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://youtoogrow.ritiksingh.in"
                target="_blank"
                rel="noopener"
                aria-label="YouTooGrow - YouTube Marketing Agency"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-10 rounded-full text-foreground/80 group-hover/dock-icon:text-red-500 dark:group-hover/dock-icon:text-blue-400 group-hover/dock-icon:bg-gradient-to-tr group-hover/dock-icon:from-red-500/20 group-hover/dock-icon:to-blue-500/20 group-hover/dock-icon:shadow-[0_0_16px_rgba(220,38,38,0.5)] transition-all duration-200"
                )}
              >
                <TrendingUp className="size-4 transition-transform duration-200 group-hover/dock-icon:scale-125" />
              </a>
            </TooltipTrigger>
            <TooltipContent className="hidden sm:block border border-red-500/30 bg-background text-foreground shadow-[0_4px_16px_rgba(220,38,38,0.25)]">
              <p>YouTooGrow</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
        <Separator orientation="vertical" className="h-2/3 my-auto w-[1.5px] bg-gradient-to-b from-red-500/60 via-blue-500/60 to-red-500/60 transition-all duration-300 group-hover/dock:scale-y-110 group-hover/dock:opacity-90" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <AIChatTrigger />
            </TooltipTrigger>
            <TooltipContent className="hidden sm:block border border-red-500/30 bg-background text-foreground shadow-[0_4px_16px_rgba(220,38,38,0.25)]">
              <p>Ask Ritik&apos;s AI</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
  );
}
