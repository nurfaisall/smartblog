"use client";

import { useState } from "react";
import { Topbar } from "./Topbar";
import { Sidebar } from "./Sidebar";

type Props = {
  children: React.ReactNode;
  postsCount: number;
  glossaryCount: number;
  authorsCount: number;
};

export function AppShell({ children, postsCount, glossaryCount, authorsCount }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Topbar onMenuClick={() => setOpen(true)} />
      <div className={"scrim" + (open ? " show" : "")} onClick={() => setOpen(false)} />
      <div className="layout">
        <Sidebar
          open={open}
          postsCount={postsCount}
          glossaryCount={glossaryCount}
          authorsCount={authorsCount}
        />
        <main className="main">{children}</main>
      </div>
    </>
  );
}
