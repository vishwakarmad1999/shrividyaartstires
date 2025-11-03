import Tire from "./Tire";
import SearchIcon from "./SearchIcon";
import tiresList from "./tireslist";
import { useState } from "react";

function App() {
  const [tires, setTires] = useState(tiresList);

  function handleInputChange(e) {
    if (!e.target.value) {
      setTires(tiresList);
    } else {
      setTires(tiresList.filter((tire) => tire.includes(e.target.value)));
    }
  }

  return (
    <>
      <div className="input-group mb-3">
        <span className="input-group-text">
          <SearchIcon />
        </span>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="searchbox"
            placeholder="Search Tires"
            onChange={handleInputChange}
          />
          <label htmlFor="searchbox">Search Tires</label>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead className="table-dark">
            <tr>
              <th scope="col">Size</th>
              <th scope="col">Name</th>
              <th scope="col">Price</th>
            </tr>
          </thead>
          <tbody>
            {tires.map((tire) => (
              <Tire details={tire} key={tire} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
