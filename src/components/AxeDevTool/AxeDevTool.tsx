import { useEffect } from "react";
import React from "react";
import ReactDOM from "react-dom";
import { logAxeViolationsCollapsed } from "./logAxeViolationsCollapsed";

/** Dev-only: wires @axe-core/react. Collapsed summary + per-rule text (no %o — avoids DOM tree spam in Chrome). */
export function AxeDevTool() {
  useEffect(() => {
    if (typeof window === "undefined" || process.env.NODE_ENV === "production") {
      return;
    }

    let cancelled = false;

    import("@axe-core/react").then(({ default: axe }) => {
      if (cancelled) return;

      axe(React, ReactDOM, 2000, {}, undefined, (results) => {
        if (results.violations.length === 0) return;

        const parts = results.violations.map((v) => `${v.id}×${v.nodes.length}`);
        console.groupCollapsed(`[axe] ${parts.join(", ")}`);
        logAxeViolationsCollapsed(results);
        console.groupEnd();
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
