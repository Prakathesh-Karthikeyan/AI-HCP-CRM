import { useEffect, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function AnalyticsChart() {

  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    positive: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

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

  const data = {

    labels: [
      "Positive",
      "Today's Visits",
      "Others"
    ],

    datasets: [
      {
        data: [
          stats.positive,
          stats.today,
          stats.total - stats.positive
        ]
      }
    ]

  };

  return (

    <div className="card">

      <h3>Interaction Analytics</h3>

      <Pie data={data} />

    </div>

  );

}

export default AnalyticsChart;