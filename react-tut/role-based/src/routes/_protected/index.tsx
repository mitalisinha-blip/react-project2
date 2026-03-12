
import React from "react";
import { createRoute } from "@tanstack/react-router";
import { Route } from "../__root.tsx";

export const route = createRoute({
    path: '/_protected/index',
    getParentRoute: () => Route,
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/_protected/index"! </div>;
}
