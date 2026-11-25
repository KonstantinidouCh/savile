// ─── App — providers and routes ──────────────────────────────────────────────
//
// Server state: one QueryClient. Toasts: one provider. Routes: every screen is
// a child of the shell; top-level destinations are listed in navigation.ts.

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./AppShell";
import { DEFAULT_PATH } from "./navigation";
import { ToastProvider } from "../shared/components/Toast";
import { StyleGuideScreen } from "../features/style-guide/StyleGuideScreen";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/style-guide" element={<StyleGuideScreen />} />
              {/* <Route path="/projects" element={<ProjectsScreen />} /> */}
              <Route path="*" element={<Navigate to={DEFAULT_PATH} replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}
