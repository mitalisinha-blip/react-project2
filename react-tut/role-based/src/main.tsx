import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { Router } from '@tanstack/react-router'
// import { routeTree } from './routeTree.gen'

// 1. Create router instance
const router = new Router({})
// const router = new Router({ routeTree })

// 2. Mount your app using the router
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
)
