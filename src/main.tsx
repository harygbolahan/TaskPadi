import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { AdminThemeProvider } from "@/components/AdminThemeProvider.tsx"
import { ConfirmDialogProvider } from "@/components/ConfirmDialogProvider.tsx"
import { ThemeProvider } from "@/components/ThemeProvider.tsx"
import { Toaster } from "@/components/ui/Toast.tsx"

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
