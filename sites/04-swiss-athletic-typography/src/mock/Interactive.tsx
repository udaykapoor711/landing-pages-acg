"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------ Jury bio dialog
 * No portraits: the dialog shows name, role and bio text only. */
export function BioButton({
  who,
  className,
  children,
}: {
  who: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const chair = who === "chair";
  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={ref}
        className="x-dialog"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div style={{ position: "relative" }}>
          <button type="button" className="x-dlg-x" aria-label="Close" onClick={() => ref.current?.close()}>
            ×
          </button>
          <div className="x-dlg">
            <div>
              <h2 className="x-h" style={{ fontSize: 28, margin: "0 0 6px" }}>
                {chair ? "Fatma Samoura" : <span className="tbc">[Name]</span>}
              </h2>
              <p className="x-muted" style={{ margin: "0 0 16px" }}>
                {chair ? "Jury chair" : <span className="tbc">[Title, organisation]</span>}
              </p>
              <p>
                <span className="tbc">Full bio TBC, supplied by ACG</span>
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

/* ------------------------------------------------------------ Challenges: jump select */
export function JumpSelect({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <select
      id={id}
      onChange={(e) => {
        location.hash = "c" + e.target.value;
      }}
    >
      {children}
    </select>
  );
}

/* ------------------------------------------------------------ Cookie banner */
const COOKIE_EVENT = "acg:cookie-open";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("acg-ck")) setOpen(true);
    } catch {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(COOKIE_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_EVENT, reopen);
  }, []);
  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("acg-ck", "1");
    } catch {}
  };
  if (!open) return null;
  return (
    <div className="x-cookie" role="dialog" aria-label="Cookie preferences">
      <p>
        <strong>Cookies</strong> <span className="x-tag">copy TBC</span>
      </p>
      <p className="x-small" style={{ marginTop: 6, color: "#555" }}>
        Essential cookies always on; analytics cookies only after consent; choice changeable at any time.{" "}
        <span className="tbc">Banner wording TBC</span>
      </p>
      <div className="x-row">
        <button type="button" className="x-btn x-btn-sec" onClick={close}>
          Reject <span className="x-tag">TBC</span>
        </button>
        <button type="button" className="x-btn x-btn-brand" onClick={close}>
          Accept <span className="x-tag">TBC</span>
        </button>
      </div>
    </div>
  );
}

/** Footer link (or button) that reopens the cookie banner. */
export function CookieLink({
  className,
  button,
  children,
}: {
  className?: string;
  button?: boolean;
  children: ReactNode;
}) {
  const open = () => window.dispatchEvent(new Event(COOKIE_EVENT));
  if (button)
    return (
      <button type="button" className={className} onClick={open}>
        {children}
      </button>
    );
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event(COOKIE_EVENT));
      }}
    >
      {children}
    </a>
  );
}
