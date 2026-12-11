import type { ScopedThreadRef } from "@t3tools/contracts";

// Fork: reopen the thread that was open when the app closed.
const STORAGE_KEY = "t3code:last-open-thread:v1";
let startupRestoreHandled = false;

export function rememberLastOpenThread(ref: ScopedThreadRef): void {
  startupRestoreHandled = true;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ environmentId: ref.environmentId, threadId: ref.threadId }),
    );
  } catch {}
}

type StoredThread = { environmentId: string; threadId: string };
let startupThread: StoredThread | null | undefined;

function readStoredThread(): StoredThread | null {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (
      typeof value === "object" &&
      value !== null &&
      "environmentId" in value &&
      "threadId" in value &&
      typeof value.environmentId === "string" &&
      typeof value.threadId === "string"
    ) {
      return { environmentId: value.environmentId, threadId: value.threadId };
    }
  } catch {}
  return null;
}

/** The thread open when the app last closed, until the start page has opened something. */
export function startupThreadToRestore(): StoredThread | null {
  if (startupRestoreHandled) return null;
  startupThread ??= readStoredThread();
  return startupThread;
}

export function finishStartupRestore(): void {
  startupRestoreHandled = true;
}
