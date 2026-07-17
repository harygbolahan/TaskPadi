import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { AdminThemeProvider } from "@/components/admin-theme-provider.tsx"
import { ConfirmDialogProvider } from "@/components/confirm-dialog-provider.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster } from "@/components/ui/toast.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AdminThemeProvider>
        <ConfirmDialogProvider>
          <App />
          <Toaster />
        </ConfirmDialogProvider>
      </AdminThemeProvider>
    </ThemeProvider>
  </StrictMode>
)
