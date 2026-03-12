// import * as React from 'react';
// // import react from 'react';
// import { Outlet, createRootRoute } from '@tanstack/react-router'


// export const Route = createRootRoute({
//     component: RootComponent
// })

// function RootComponent() {
//     return (
//         <React.Fragment>
//             <div>
//                 <div>Hello "__root"!</div>
//                 <Outlet />
//             </div>
//         </React.Fragment>
//     )
// }




// src/routes/__root.tsx

import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'

// 1. Create and export the route
export const Route = createRootRoute({
    component: RootComponent,
})

// 2. The root component that wraps your app
function RootComponent() {
    return (
        <div>
            <h1>Hello "__root"!</h1>
            <Outlet /> {/* Renders child routes here */}
        </div>
    )
}
