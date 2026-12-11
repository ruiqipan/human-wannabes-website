"use client";

import { useState, type ReactNode } from "react";
import QrDialog, { WECHAT_QR } from "@/components/ui/QrDialog";

interface Props {
  /** Defaults to an inline text link; pass className/children for a button look. */
  className?: string;
  children?: ReactNode;
}

export default function WeChatContactButton({
  className = "hw-link inline underline decoration-[var(--accent-red)] underline-offset-4",
  children = "WeChat",
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {children}
      </button>
      {isOpen && (
        <QrDialog
          content={{ ...WECHAT_QR, title: "Add Dr-Haz on WeChat" }}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
