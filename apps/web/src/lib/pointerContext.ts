import { parseScopedThreadKey } from "@t3tools/client-runtime/environment";
import type { ScopedThreadRef } from "@t3tools/contracts";

/**
 * The sidebar thread row under the pointer. Read when a shortcut fires rather than
 * tracked on pointer moves, so hovering the list costs nothing.
 */
export function readHoveredSidebarThreadRef(): ScopedThreadRef | null {
  const key = document.querySelector<HTMLElement>("li[data-thread-item]:hover")?.dataset.threadItem;
  return key ? parseScopedThreadKey(key) : null;
}

/** Whether a copy shortcut would copy selected text, in the page or in a focused text field. */
export function isTextSelected(): boolean {
  const active = document.activeElement;
  if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) {
    return active.selectionStart !== active.selectionEnd;
  }
  const selection = document.getSelection();
  return selection !== null && !selection.isCollapsed && selection.toString() !== "";
}
