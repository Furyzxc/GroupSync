import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createContext, RouterProvider} from "react-router";
import {router} from "./router.tsx";
import "./shared/styles/global.css"
import {QueryClientProvider} from '@tanstack/react-query'
import {queryClient} from "@/shared/api/api.ts";

const AuthContext = createContext(false)

console.log(AuthContext)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
  </StrictMode>,
)
