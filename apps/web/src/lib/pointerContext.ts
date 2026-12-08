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
