"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { MacapLogo } from "@/components/brand/marks";

type Item = { href: string; label: string; current: (pathname: string) => boolean };

const focusableSelector = ["a[href]", "button:not([disabled])", "[tabindex]:not([tabindex='-1'])"].join(",");

function subscribeToNothing() {
  return () => {};
}

function isClient() {
  return true;
}

function isServer() {
  return false;
}

function focusableWithin(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>(focusableSelector)].filter((node) => {
    if (node.getAttribute("aria-hidden") === "true") return false;
    return node.getClientRects().length > 0;
  });
}

/**
 * The mobile menu is portalled to the body. It sits outside the header, so the
 * white type and text-shadow used over a photograph cannot leak into the drawer.
 */
export function MobileNav({ primary, secondary }: { primary: Item[]; secondary: Item[] }) {
  const pathname = usePathname() || "/";
  const mounted = useSyncExternalStore(subscribeToNothing, isClient, isServer);
  const [open, setOpen] = useState(false);
  const [trackedPath, setTrackedPath] = useState(pathname);
  const wasOpen = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setOpen(false);
  }

  const setMenu = useCallback((next: boolean) => {
    setOpen(next);
  }, []);

  useLayoutEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setMenu(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [setMenu]);

  useLayoutEffect(() => {
    const drawer = drawerRef.current;
    if (!open || !drawer) {
      if (wasOpen.current) {
        const trigger = triggerRef.current;
        const active = document.activeElement;
        const focusWasInDrawer =
          active === document.body || (drawer != null && active instanceof Node && drawer.contains(active));
        if (trigger && focusWasInDrawer && trigger.getClientRects().length > 0) {
          trigger.focus({ preventScroll: true });
        }
      }
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    drawer.querySelector<HTMLElement>(".menu-close")?.focus({ preventScroll: true });

    const menuIsOpen = () => drawer.closest(".menu-root")?.getAttribute("data-open") === "true";

    const onKeyDown = (event: KeyboardEvent) => {
      if (!menuIsOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setMenu(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusableWithin(drawer);
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last?.focus({ preventScroll: true });
        }
        return;
      }
      if (active === last) {
        event.preventDefault();
        first?.focus({ preventScroll: true });
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      if (!menuIsOpen()) return;
      const target = event.target;
      if (target instanceof Node && drawer.contains(target)) return;
      const items = focusableWithin(drawer);
      (items[0] ?? drawer).focus({ preventScroll: true });
    };

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open, setMenu]);

  const contactCurrent = pathname === "/contact" || pathname.startsWith("/contact/");

  const linkItems = (items: Item[]) =>
    items.map((item) => (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={item.current(pathname) ? "page" : undefined}
          className="nav-link menu-link"
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="site-menu nav-link border border-current px-3 py-2 lg:hidden"
        aria-expanded={open}
        aria-controls="site-drawer"
        aria-haspopup="dialog"
        onClick={() => setMenu(!open)}
      >
        Menu
      </button>
      {mounted
        ? createPortal(
            <div className="menu-root" data-open={open ? "true" : "false"} inert={open ? undefined : true}>
              <div className="menu-backdrop" aria-hidden="true" onClick={() => setMenu(false)} />
              <div
                ref={drawerRef}
                id="site-drawer"
                className="menu-panel"
                role="dialog"
                aria-modal={open || undefined}
                aria-labelledby={titleId}
                tabIndex={-1}
              >
                <div className="menu-bar">
                  <p id={titleId} className="type-eyebrow">
                    Menu
                  </p>
                  <button type="button" className="menu-close" aria-label="Close menu" onClick={() => setMenu(false)}>
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="menu-scroll">
                  <nav
                    aria-label="Primary"
                    onClick={(event) => {
                      if (event.target instanceof Element && event.target.closest("a")) setMenu(false);
                    }}
                  >
                    <ul className="menu-list">
                      {linkItems(primary)}
                      <li className="menu-rule" aria-hidden="true" />
                      {linkItems(secondary)}
                    </ul>
                    <div className="menu-cta">
                      <Link href="/contact" className="btn" aria-current={contactCurrent ? "page" : undefined}>
                        Contact
                      </Link>
                    </div>
                  </nav>
                  <div className="menu-foot">
                    <MacapLogo className="menu-wordmark" />
                    <p className="type-eyebrow text-grey">Since 1930</p>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
