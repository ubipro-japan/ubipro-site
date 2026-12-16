import { Navigate, type RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import PrivacyPage from "@/pages/legal/Privacy";
import TermsPage from "@/pages/legal/Terms";
import ServiceDetailPage from "@/pages/services/page";
import ProskuPage from "@/pages/prosku/page";
import ProskuOfferPage from "@/pages/prosku/offer/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/prosku",
    element: <ProskuPage />,
  },
  {
    // Sales-email landing page (not indexed, not in the sitemap)
    path: "/prosku-offer",
    element: <ProskuOfferPage />,
  },
  {
    // Old PROSKU page moved to /prosku
    path: "/services/prosku",
    element: <Navigate to="/prosku" replace />,
  },
  {
    path: "/services/:slug",
    element: <ServiceDetailPage />,
  },
  {
    path: "/privacy",
    element: <PrivacyPage />,
  },
  {
    path: "/terms",
    element: <TermsPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
