import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from "./components/Layout/Layout";
import About from "./components/About/About";
import Home from "./components/Home/Home";


let query = new QueryClient()
let routes = createBrowserRouter([
  {
    path:"",
    element: <Layout/>,
    children:[
      {path:'/',element:<Home/>},
      {path:'/about',element:<About/>},
    ]
  }
])
function App() {
  return (
    <> 
            <QueryClientProvider client={query}>
                <RouterProvider router={routes}></RouterProvider>
            </QueryClientProvider>
    </>
  );
}

export default App;
