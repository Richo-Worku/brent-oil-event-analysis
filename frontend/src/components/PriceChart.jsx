import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from "recharts";

function PriceChart({
  prices,
  events
}) {
  return (
    <ResponsiveContainer
      width="100%"
      height={500}
    >
      <LineChart data={prices}>
        <XAxis dataKey="Date" />

        <YAxis />

        <Tooltip />

        <Line
          dataKey="Price"
          stroke="#2563eb"
          dot={false}
        />

        {events.map((event, idx) => (
          <ReferenceLine
            key={idx}
            x={event.Date}
            label={event.Event}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export default PriceChart;