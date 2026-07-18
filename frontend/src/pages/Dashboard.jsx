import AnalyticsChart from "../components/AnalyticsChart";
import DashboardCards from "../components/DashboardCards";
import InteractionForm from "../components/InteractionForm";
import AIAssistant from "../components/AIAssistant";
import InteractionHistory from "../components/InteractionHistory";
import Navbar from "../components/Navbar";
import { useState } from "react";

import "../styles/dashboard.css";

function Dashboard() {

  const [selectedInteraction, setSelectedInteraction] = useState(null);

  const [refresh, setRefresh] = useState(false);

  const [aiData, setAiData] = useState(null);

  const refreshInteractions = () => {
    setRefresh(!refresh);
    setSelectedInteraction(null);
  };

  return (
    <>
      <Navbar />

      <DashboardCards refresh={refresh} />

      <div className="container">

        <div className="left">

          <InteractionForm
            selectedInteraction={selectedInteraction}
            refreshInteractions={refreshInteractions}
            aiData={aiData}
          />

        </div>

        <div className="center">

          <AnalyticsChart />

          <br />

          <AIAssistant
            setAiData={setAiData}
          />

        </div>

        <div className="right">

          <InteractionHistory
            onEdit={setSelectedInteraction}
            refresh={refresh}
          />

        </div>

      </div>

    </>
  );
}

export default Dashboard;