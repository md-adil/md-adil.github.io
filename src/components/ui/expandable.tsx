"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState, type ReactElement, cloneElement } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "./button";
import { Modal } from "./modal";

interface ExpandableProps {
  children: ReactElement<{ className?: string }>[];
  count?: number;
  className?: string;
  buttonClassName?: string;
  showMoreText?: string;
  showLessText?: string;
  title: string;
  modalClassName?: string;
  /** "modal" opens every item in a dialog; "inline" expands the list in place with a Show Less toggle. */
  mode?: "modal" | "inline";
}

export function Expandable({
  children,
  count: count = 3,
  className = "",
  buttonClassName = "",
  showMoreText = "Show All",
  showLessText = "Show Less",
  title,
  modalClassName,
  mode = "modal",
}: ExpandableProps) {
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inline = mode === "inline";
  const shouldShowButton = inline ? children.length > count : true;
  const expanded = inline && isOpen;

  function toggle() {
    if (!inline) {
      setIsOpen(true);
      return;
    }
    if (isOpen) {
      // Collapsing removes everything below the fold; bring the list back into view if its top scrolled away.
      const top = listRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) {
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setIsOpen(!isOpen);
  }

  const label = expanded ? showLessText : showMoreText;

  return (
    <>
      <div ref={listRef} className={twMerge(className, "scroll-mt-24")}>
        {children.map((child, index) =>
          cloneElement(child, {
            className: twMerge(child.props.className, index >= count && !expanded && "hidden"),
            key: index,
          }),
        )}
      </div>

      {shouldShowButton && (
        <div className="mt-8 flex justify-center">
          <Button
            onClick={toggle}
            variant="secondary"
            rounded
            className={twMerge("group flex cursor-pointer items-center gap-2 bg-white", buttonClassName)}
            aria-label={label}
            aria-expanded={inline ? expanded : undefined}
          >
            <span>{label}</span>
            <ChevronDown
              size={18}
              className={twMerge(
                "transition-transform duration-300",
                expanded ? "rotate-180 group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5",
              )}
            />
          </Button>
        </div>
      )}

      {!inline && (
        <Modal open={isOpen} onOpenChange={setIsOpen} title={title} className={modalClassName}>
          <div className={className}>{children}</div>
        </Modal>
      )}
    </>
  );
}
