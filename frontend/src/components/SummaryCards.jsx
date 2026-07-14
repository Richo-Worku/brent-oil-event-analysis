function SummaryCards({ summary }) {
  if (!summary) return null;

  return (
    <div className="cards">
      <div>
        Change Point:
        {summary.change_point_date}
      </div>

      <div>
        Before:
        ${summary.price_before}
      </div>

      <div>
        After:
        ${summary.price_after}
      </div>

      <div>
        Increase:
        {summary.percentage_change}%
      </div>
    </div>
  );
}

export default SummaryCards;