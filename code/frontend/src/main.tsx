import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./shared/styles/global.css"
import {QueryClientProvider} from '@tanstack/react-query'
import { queryClient} from "@/shared/api/api.ts";
import {App} from "@/app/App.tsx";





createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
  </StrictMode>,
)
