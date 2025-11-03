import "./Tire.css"

export default function Tire(props) {
  const { details } = props;
  const [_, fullTireNo, tireName, price] = details.split(", ")
  return (
    <tr className="tire">
      <td>{fullTireNo}</td>
      <td>{tireName}</td>
      <td>₹{price}</td>
    </tr>
  );
}
