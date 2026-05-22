import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from 'react-router-dom'

import HomePage from "./pages/HomePage"
import ContentPage, { contentLoader } from "./pages/ContentPage"

import NavBar, { pageLoader } from "./layouts/NavBar"
import NavigateBackButton from "./components/NavigateBackButton"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<NavBar />} loader={pageLoader}>
      <Route index element={<HomePage />} />

      <Route
        path="cosmos/:id"
        element={
          <>
            <ContentPage />
            <NavigateBackButton />
          </>
        }
        loader={contentLoader}
      />
    </Route>
  )
)

function App() {
  return <RouterProvider router={router} />
}

export default App
