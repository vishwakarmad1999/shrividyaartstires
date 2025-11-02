export default function Tire(props) {
  const { details } = props;
  const [tireNo, fullTireNo, tireName, price] = details.split(", ")
  return (
    <tr className="tire">
      <td>{fullTireNo}</td>
      <td>{tireName}</td>
      <td>₹{price}</td>
      <td>{tireNo}</td>
    </tr>
  );
}
