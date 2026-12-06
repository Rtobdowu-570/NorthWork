import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route} from 'react-router'
import HomePage from './pages/HomePage'
import JobPage from './pages/JobPage'
import NotFoundPage from './pages/NotFoundPage'
import MainLayout from './layout/MainLayout'

// Created once, outside the component, so it isn't rebuilt on every render.
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout/>} >
      <Route index element={<HomePage />} />
      <Route path='jobs/:id' element={<JobPage />} />
      <Route path='*' element={<NotFoundPage title='You wandered off' message='The link may be broken'/>}/>
    </Route>
  )
)

function App() {
  return <RouterProvider router={router} />
}

export default App
