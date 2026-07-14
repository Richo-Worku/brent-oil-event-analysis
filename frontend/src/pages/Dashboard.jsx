import { useEffect, useState } from "react";
import {
  getPrices,
  getEvents,
  getSummary,
} from "../services/api";

import SummaryCards from "../components/SummaryCards";
import PriceChart from "../components/PriceChart";

function Dashboard() {
  const [prices, setPrices] = useState([]);
  const [events, setEvents] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const pricesRes = await getPrices();
    const eventsRes = await getEvents();
    const summaryRes = await getSummary();

    setPrices(pricesRes.data);
    setEvents(eventsRes.data);
    setSummary(summaryRes.data);
  };

  return (
    <div>
      <SummaryCards summary={summary} />

      <PriceChart
        prices={prices}
        events={events}
      />
    </div>
  );
}

export default Dashboard;