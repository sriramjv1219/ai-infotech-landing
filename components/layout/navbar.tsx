"use client";
import { BrainCircuit, Menu } from "lucide-react";
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Separator } from "../ui/separator";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { ToggleTheme } from "./toogle-theme";
import en from "@/lib/en";

interface RouteProps {
  href: string;
  label: string;
}

interface FeatureProps {
  title: string;
  // description: string;
}

const routeList: RouteProps[] = [
  // {
  //   href: "#testimonials",
  //   label: "Testimonials",
  // },
  // {
  //   href: "#team",
  //   label: "Team",
  // },
  {
    href: "#industries",
    label: "Industries",
  },
  {
    href: "#services",
    label: "Services",
  },
  {
    href: "#contact",
    label: "Contact",
  },
  // {
  //   href: "#faq",
  //   label: "FAQ",
  // },
];

const featureList: FeatureProps[] = [
  {
    title: "Data Engineering",
    // description: "Highlight how your product solves user problems.",
  },
  {
    title: "Data Science",
  },
  {
    title: "IT Consulting services",
  },
  {
    title: "Software Development",
  },
  {
    title: "DevOps",
  },
  {
    title: "Quality Assurance",
  },
  // {
  //   title: "ETL Solutions",
  //   // description: "Leverages social proof elements to establish trust and credibility.",
  // },
  // {
  //   title: "Business Intelligence",
  //   // description: "Make your lead capture form visually appealing and strategically.",
  // },
  // {
  //   title: "AI and Machine Learning",
  // },
  // {
  //   title: "Product Development",
  // },
  // // {
  // //   title: "Cloud Technology",
  // // },
  // // {
  // //   title: "DevOps",
  // // },
  // {
  //   title: "Software Engineering",
  // },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <header className="shadow-inner bg-opacity-15 w-[90%] md:w-[70%] lg:w-[75%] lg:max-w-screen-xl top-5 mx-auto sticky border border-secondary z-40 rounded-2xl flex justify-between items-center p-2 bg-card">
      <Link href="/" className="font-bold text-lg flex items-center">
        <BrainCircuit className="bg-gradient-to-tr border-secondary from-primary via-primary/70 to-primary rounded-lg w-9 h-9 mr-2 border text-white" />
        {en.navbar.name}
      </Link>
      {/* <!-- Mobile --> */}
      <div className="flex items-center lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Menu
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer lg:hidden"
            />
          </SheetTrigger>

          <SheetContent
            side="left"
            className="flex flex-col justify-between rounded-tr-2xl rounded-br-2xl bg-card border-secondary"
          >
            <div>
              <SheetHeader className="mb-4 ml-4">
                <SheetTitle className="flex items-center">
                  <Link href="/" className="flex items-center">
                    <BrainCircuit className="bg-gradient-to-tr border-secondary from-primary via-primary/70 to-primary rounded-lg w-9 h-9 mr-2 border text-white" />
                    {en.navbar.name}
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-2">
                <Button
                    key='aboutus'
                    onClick={() => setIsOpen(false)}
                    asChild
                    variant="ghost"
                    className="justify-start text-base"
                  >
                    <Link href="#about">About Us</Link>
                  </Button>
                {routeList.map(({ href, label }) => (
                  <Button
                    key={href}
                    onClick={() => setIsOpen(false)}
                    asChild
                    variant="ghost"
                    className="justify-start text-base"
                  >
                    <Link href={href}>{label}</Link>
                  </Button>
                ))}
              </div>
            </div>

            <SheetFooter className="flex-col sm:flex-col justify-start items-start">
              <Separator className="mb-2" />

              {/* <ToggleTheme /> */}
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* <!-- Desktop --> */}
      <NavigationMenu className="hidden lg:block mx-auto">
        <NavigationMenuList>
          <NavigationMenuLink key='about' asChild>
                <Link href="#about" className="text-base px-2">
                  About Us
                </Link>
              </NavigationMenuLink>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="bg-card text-base">
              {en.navbar.technologiesLabel}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-[250px] gap-5 p-4">
                <ul className="flex flex-col gap-2">
                  {featureList.map(({ title }) => (
                    <li key={title}>
                      <Link
                        href="#services"
                        className="block rounded-md p-3 text-sm hover:bg-muted"
                      >
                        <p className="mb-1 font-semibold leading-none text-foreground">
                          {title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            {routeList.map(({ href, label }) => (
              <NavigationMenuLink key={href} asChild>
                <Link href={href} className="text-base px-2">
                  {label}
                </Link>
              </NavigationMenuLink>
            ))}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {/* <div className="hidden lg:flex">
        <ToggleTheme />

        <Button asChild size="sm" variant="ghost" aria-label="View on GitHub">
          <Link
            aria-label="View on GitHub"
            href="https://github.com/nobruf/shadcn-landing-page.git"
            target="_blank"
          >
            <Github className="size-5" />
          </Link>
        </Button>
      </div> */}
    </header>
  );
};
