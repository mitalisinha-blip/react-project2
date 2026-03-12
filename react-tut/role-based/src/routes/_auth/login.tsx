// import React from "react";
import { createFileRoute, createRoute } from "@tanstack/react-router";
import { Component } from "react";
import { Route } from "../__root.tsx";

// export const route = createFileRoute('/_auth/login')({
//     component: RouteComponent,
// });

export const route = createRoute({
    path: '/_auth/unauthorised',
    getParentRoute: () => Route,
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <div>Hello "_auth"!</div>
    )
}

