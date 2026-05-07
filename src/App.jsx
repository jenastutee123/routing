import React from "react";
import { createBrowserRouter, RouterProvider, Link } from "react-router-dom"
import Home from "./components/Home";
import Contact from "./components/Contact"
import About from "./components/About";
import DashBoard from "./components/DashBoard"
import Products from "./components/Products";
import Navbar from "./components/Navbar";
import GetStarted from "./components/GetStarted";
import LiveDemo from "./components/LiveDemo";
import ProductId from "./components/ProductId";
import Product from "./components/Product";

const App = () => {
    const router = createBrowserRouter(
        [
            {
                path: '/',
                element:
                    <div>
                        <Navbar />
                        <Home />
                    </div>
            },
            {
                path: '/contact',
                element:
                    <div>
                        <Navbar />
                        <Contact />
                    </div>
            },
            {
                path: '/about',
                element:
                    <div>
                        <Navbar />
                        <About />
                    </div>
            },
            {
                path: '/dashboard',
                element:
                    <div>
                        <Navbar />
                        <DashBoard />
                    </div>
            },
            {
                path: '/products',
                element:
                    <div>
                        <Navbar />
                        <Products />
                    </div>,
                children: [
                    {
                        path: 'product',
                        element: <Product />
                    }
                ]
            },
            {
                path: '/get-started',
                element:
                    <div>
                        <Navbar />
                        <GetStarted />
                    </div>
            },
            {
                path: '/live-demo',
                element:
                    <div>
                        <Navbar />
                        <LiveDemo />
                    </div>
            },
            {
                path: '/product-id/:id',
                element:
                    <div>
                        <Navbar />
                        <ProductId />
                    </div>
            },
            {
                path: '*',
                element:
                    <div>
                        <Navbar />
                        <div className="min-h-screen flex items-center justify-center bg-gray-100">
                            <div className="text-center">
                                <h1 className="text-6xl font-bold text-indigo-600">404</h1>
                                <p className="text-2xl mt-4 text-gray-900">Page Not Found</p>
                                <Link to="/" className="mt-6 inline-block text-indigo-600 hover:text-indigo-500">Go back home</Link>
                            </div>
                        </div>
                    </div>
            },
        ]
    );
    return (
        <>
            <RouterProvider router={router} />
        </>
    );
};

export default App;
