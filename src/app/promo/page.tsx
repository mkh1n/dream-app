import Image from "next/image";

export default function Home() {
  var greeting = "Good Morning";
  var user = {name: "John", token: "12345", age: 30, strike: 24, };
  var lastRecord = {
    title: "Last Record Title",
    description: "This is the description of the last record.",
    createdAt: new Date().toLocaleString(),
  };
  var todayDate = new Date().toLocaleDateString('en-US', { 
    month:"short",
    day: 'numeric'  
  }).split(' ');

  return (
    <div className="container">
      <div className="greeting">{greeting}, {user.name}!</div>
      
      <div className="content">
        {/* Блок со страйком */}
        <div className="strike-card">
          <div className="strike-count">
            <img src="fire.png" alt="Fire" className="strike-icon" />
            {user.strike}
          </div>
        </div>

        {/* Блок с луной и датой */}
        <div className="moon-section">
          <div className="new-record">
            <a href="/new" className="new-button">
              <div className="new-button-icon">+</div>
            </a>
          </div>
          <div className="moon-container">
            <div className="date-display">
              <div className="todayDay">
                {todayDate[1]}
              </div>
              <div className="todayMonth">
                {todayDate[0]}
              </div>
              </div>
            <img src="moon.png" alt="Moon" className="moon-image" />
          </div>
        </div>
      </div>

      {/* Блок истории */}
      <div className="history-section">
        <div className="history-title">History</div>
        <div className="last-record">
          <div className="record-date">{lastRecord.createdAt}</div>
          <div>
            <div className="record-title">{lastRecord.title}</div>
            <div className="record-description">
              {lastRecord.description}
              <a href="#" className="see-more">see more...</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}