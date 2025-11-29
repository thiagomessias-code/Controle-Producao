import { Route, Switch } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import AppContainer from "@/components/layout/AppContainer";
import Loading from "@/components/ui/Loading";

// Auth Pages
import Login from "@/pages/Auth/Login";
import Preload from "@/pages/Auth/Preload";

// App Pages
import Home from "@/pages/Home/Home";
import Profile from "@/pages/Profile/Profile";

// Groups Pages
import GroupList from "@/pages/Groups/GroupList";
import GroupCreate from "@/pages/Groups/GroupCreate";
import GroupDetails from "@/pages/Groups/GroupDetails";
import GroupEdit from "@/pages/Groups/GroupEdit";
import GroupQRCode from "@/pages/Groups/GroupQRCode";

// Production Pages
import RegisterProduction from "@/pages/Production/RegisterProduction";
import ProductionHistory from "@/pages/Production/ProductionHistory";

// Incubation Pages
import IncubationList from "@/pages/Incubation/IncubationList";
import IncubationCreate from "@/pages/Incubation/IncubationCreate";
import IncubationDetails from "@/pages/Incubation/IncubationDetails";

// Mortality Pages
import RegisterMortality from "@/pages/Mortality/RegisterMortality";
import MortalityHistory from "@/pages/Mortality/MortalityHistory";

// Feed Pages
import FeedUsage from "@/pages/Feed/FeedUsage";

// Sales Pages
import RegisterSale from "@/pages/Sales/RegisterSale";
import SalesHistory from "@/pages/Sales/SalesHistory";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loading fullScreen message="Carregando..." />;
  }

  if (!isAuthenticated) {
    window.location.href = "/login";
    return null;
  }

  return <AppContainer><Component /></AppContainer>;
}

export default function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Preload />;
  }

  return (
    <Switch>
      {/* Auth Routes */}
      <Route path="/login" component={Login} />
      <Route path="/preload" component={Preload} />

      {/* Protected Routes */}
      <Route path="/" component={() => <ProtectedRoute component={Home} />} />
      <Route path="/profile" component={() => <ProtectedRoute component={Profile} />} />

      {/* Groups Routes */}
      <Route path="/groups" component={() => <ProtectedRoute component={GroupList} />} />
      <Route path="/groups/create" component={() => <ProtectedRoute component={GroupCreate} />} />
      <Route path="/groups/:id" component={() => <ProtectedRoute component={GroupDetails} />} />
      <Route path="/groups/:id/edit" component={() => <ProtectedRoute component={GroupEdit} />} />
      <Route path="/groups/:id/qrcode" component={() => <ProtectedRoute component={GroupQRCode} />} />

      {/* Production Routes */}
      <Route path="/production" component={() => <ProtectedRoute component={ProductionHistory} />} />
      <Route path="/production/register" component={() => <ProtectedRoute component={RegisterProduction} />} />

      {/* Incubation Routes */}
      <Route path="/incubation" component={() => <ProtectedRoute component={IncubationList} />} />
      <Route path="/incubation/create" component={() => <ProtectedRoute component={IncubationCreate} />} />
      <Route path="/incubation/:id" component={() => <ProtectedRoute component={IncubationDetails} />} />

      {/* Mortality Routes */}
      <Route path="/mortality" component={() => <ProtectedRoute component={MortalityHistory} />} />
      <Route path="/mortality/register" component={() => <ProtectedRoute component={RegisterMortality} />} />

      {/* Feed Routes */}
      <Route path="/feed" component={() => <ProtectedRoute component={FeedUsage} />} />

      {/* Sales Routes */}
      <Route path="/sales" component={() => <ProtectedRoute component={SalesHistory} />} />
      <Route path="/sales/register" component={() => <ProtectedRoute component={RegisterSale} />} />

      {/* Fallback */}
      <Route component={() => <ProtectedRoute component={() => <div className="text-center py-12">Página não encontrada</div>} />} />
    </Switch>
  );
}
