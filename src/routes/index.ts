import App from "@/App";
import About from "@/pages/about/About";
import Service from "@/pages/service/Service";
import { createBrowserRouter } from "react-router";

// routes create
export const router = createBrowserRouter([
    {
        path: "/",
        Component:App,
        children: [
            {
                path: "/about",
                Component: About
            },
            {
                path: "/service",
                Component: Service
            }
        ]
    }
])