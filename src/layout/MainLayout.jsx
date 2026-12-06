import { Outlet } from "react-router"
import Header from "../components/Header"
import { useSavedJobs } from "../hooks/useLocalStorage"

function MainLayout() {
  const { savedIds } = useSavedJobs()

  return (
    <>
      <Header savedJobTotal={savedIds.length} />
      <Outlet/>
    </>
  )
}

export default MainLayout;
