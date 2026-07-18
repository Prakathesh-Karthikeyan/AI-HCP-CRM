import { useEffect, useState } from "react";
import axios from "axios";

function DashboardCards({ refresh }) {

  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    positive: 0
  });


  useEffect(() => {
    fetchStats();
  }, [refresh]);


  const fetchStats = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/interactions/stats"
      );

      setStats(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  return (

    <div className="dashboard-cards">


      <div className="dashboard-card total">

        <div className="card-icon">
          📋
        </div>

        <div>
          <h3>Total Interactions</h3>
          <h1>{stats.total}</h1>
        </div>

      </div>



      <div className="dashboard-card today">

        <div className="card-icon">
          📅
        </div>

        <div>
          <h3>Today's Visits</h3>
          <h1>{stats.today}</h1>
        </div>

      </div>



      <div className="dashboard-card positive">

        <div className="card-icon">
          😊
        </div>

        <div>
          <h3>Positive Interactions</h3>
          <h1>{stats.positive}</h1>
        </div>

      </div>


    </div>

  );

}

export default DashboardCards;