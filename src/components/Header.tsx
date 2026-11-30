"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, telHref } from "@/data/site";
import { Icon, Logo, estimateHref } from "./ui";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

function Dropdown({ label, items, pathname }: { label: string; items: NavLink[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = `menu-${label.toLowerCase()}`;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (ref.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="dropdown"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={`nav-link${items.some((i) => isActive(pathname, i.href)) ? " active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <Icon name="chevron-down" />
      </button>
      <ul id={id} className="dropdown-menu" hidden={!open}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function Header({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // Close the mobile menu after navigation and when the desktop navigation takes over.
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1120px)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Mark’s Painting and Home Improvements, home">
          <Logo />
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          <ul>
            {items.map((item) =>
              "children" in item ? (
                // The key includes the path so an open menu resets after navigation.
                <Dropdown key={`${item.label}:${pathname}`} label={item.label} items={item.children} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link${isActive(pathname, item.href) ? " active" : ""}`}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href={estimateHref()} className="btn btn-primary header-cta">
            <Icon name="calendar-check" />
            Get a Free Estimate
          </Link>
          <a href={telHref} className="call-circle" aria-label={`Call ${site.phone.display}`}>
            <Icon name="telephone-fill" />
          </a>
          <button
            type="button"
            className="icon-btn menu-toggle"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <Icon name="list" />
          </button>
        </div>
      </div>

      {/* A modal <dialog> traps focus, closes on Escape and restores focus to the toggle. */}
      <dialog ref={dialog} className="mobile-menu" aria-label="Menu">
        <div className="mobile-menu-head">
          <span className="eyebrow">Menu</span>
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
            <Icon name="x-lg" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {items.map((item) =>
              "children" in item ? (
                <li key={item.label}>
                  <details>
                    <summary>
                      {item.label}
                      <Icon name="chevron-down" />
                    </summary>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={close} aria-current={pathname === child.href ? "page" : undefined}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <Link href={estimateHref()} className="btn btn-primary" onClick={close}>
          <Icon name="calendar-check" />
          Get a Free Estimate
        </Link>
      </dialog>
    </header>
  );
}
