"use client";

import { useEffect, useLayoutEffect } from "react";

// GSAP/SplitType mutate the DOM directly outside React's own tracking, so
// their setup/teardown must be synchronous with React's commit phase rather
// than deferred like a normal `useEffect` — otherwise, on a full-tree
// unmount (e.g. a client-side route change), React can attempt to remove
// nodes that a still-pending passive-effect cleanup hasn't reverted yet,
// throwing "Failed to execute 'removeChild'". `useLayoutEffect` fixes the
// ordering; this falls back to `useEffect` on the server, where
// `useLayoutEffect` would otherwise warn.
export const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
