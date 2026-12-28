import AppearanceToggle from "../components/AppearanceToggle";
import AppNavbar from "../components/AppNavbar";
import FilterEffect from "../components/FilterEffect";
import NotFound from "../components/NotFound";
import "../style/ErrorPage.css";

function ErrorPage() {
  return (
    <>
      <FilterEffect />
      <AppNavbar />
      <AppearanceToggle />
      <NotFound />
    </>
  );
}

export default ErrorPage;