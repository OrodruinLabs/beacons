// SPDX-FileCopyrightText: 2026 Orodruin Labs
// SPDX-License-Identifier: MIT

export type LineInput = {
  daemon: "up" | "down"
  routed: boolean
  mode?: "pool" | "pin"
  first?: string | null
  account?: string | null
  chain?: { on: boolean; state: "up" | "down" | "unknown"; fallback: "wait" | "direct" }
  /** Enabled accounts this route can use whose sign-in upstream rejected: named after any routed state. */
  signIn?: string[]
}

/** The one line the status bar shows. Pure: callers gather the inputs. */
export function statusLine(i: LineInput): string {
  if (!i.routed) return "◔ beacons direct"
  if (i.daemon === "down") return "◕ beacons down"
  const signIn = i.signIn?.length ? ` · needs sign-in: ${i.signIn.join(", ")}` : ""
  if (i.chain?.on && i.chain.state === "down") {
    return (i.chain.fallback === "direct" ? "◑ beacons proxy down → direct" : "◕ beacons proxy down") + signIn
  }
  const first = i.first ?? null
  const account = i.account ?? first
  const failedOver = i.mode === "pool" && account !== first
  return `${failedOver ? "◑" : "◔"} beacons ${account ?? "pool"}${signIn}`
}
