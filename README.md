- Create-react-app
- Configured tailwind css

- Create Login Page
- Create Sign UP form   
    (Formic is the library to work with large forms)
- Form Validation


# Plugins
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense

# Features
- Login/SignUp
    - Sign In/Sign up FOrm
    - Redirect to browse page
- Browse (after authentication successful)
    - Header
    - Main MOvie
- Netflix GPT

# Setup Routing
    - Install React router DOM (cmd: npm i -D react-router-dom)
        
    - create BrowseRouter in main component i.e., Body 
        import { createBrowserRouter } from 'react-router-dom'
        syntax: const appRouter = createBrowserRouter()

    - Provide the router using RouterProvider

          return (
                <div>
                <RouterProvider router={appRouter}/>
                </div>
            )