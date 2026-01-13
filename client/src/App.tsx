import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "@/pages/Home";
import Auth from "@/pages/Auth";
import Onboarding from "@/pages/Onboarding";
import AgentBuilder from "@/pages/AgentBuilder";
import Predict from "@/pages/Predict";
import X1Predict from "@/pages/X1Predict";
import Investor from "@/pages/Investor";
import Admin from "@/pages/Admin";
import Intelligence from "@/pages/Intelligence";
import Messaging from "@/pages/Messaging";
import Technology from "@/pages/Technology";
import Team from "@/pages/Team";
import VisionCortex from "@/pages/VisionCortex";
import Pricing from "@/pages/Pricing";
import Chat from "@/pages/Chat";
import MyAI from "@/pages/MyAI";
import CreateAgent from "@/pages/CreateAgent";
import LeadSniper from "@/pages/LeadSniper";
import Voice from "@/pages/Voice";
import Calendar from "@/pages/Calendar";
import Workspace from "@/pages/Workspace";
import CRM from "@/pages/CRM";
import Settings from "@/pages/Settings";
import PaperTrade from './pages/PaperTrade';
import Tools from './pages/Tools';
import NoCodeBuilder from './pages/NoCodeBuilder';
import AgentWidget from './pages/AgentWidget';
import Investors from '@/pages/Investors';
import Layout from "@/components/Layout";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/auth" component={Auth} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/agent-builder" component={AgentBuilder} />
      <Route path="/predict" component={Predict} />
      <Route path="/x1-predict" component={X1Predict} />
      <Route path="/investor" component={Investor} />
      <Route path="/admin" component={Admin} />
      <Route path="/intelligence" component={Intelligence} />
      <Route path="/messaging" component={Messaging} />
      <Route path="/technology" component={Technology} />
      <Route path="/team" component={Team} />
      <Route path="/vision-cortex" component={VisionCortex} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/chat" component={Chat} />
      <Route path="/my-ai" component={MyAI} />
      <Route path="/create-agent" component={CreateAgent} />
      <Route path="/lead-sniper" component={LeadSniper} />
      <Route path="/voice" component={Voice} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/workspace" component={Workspace} />
      <Route path="/crm" component={CRM} />
      <Route path="/settings" component={Settings} />
        <Route path="/paper-trade" component={PaperTrade} />
        <Route path="/tools" component={Tools} />
      <Route path="/nocode-builder" component={NoCodeBuilder} />
      <Route path="/agent-widget" component={AgentWidget} />
      <Route path="/investors" component={Investors} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
