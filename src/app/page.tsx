import Image from "next/image";

export default function Home() {
  var greeting = "Good Morning";
  var user = { name: "John", token: "12345", age: 30, strike: 24, };
  var lastRecord = {
    title: "Last Record Title",
    description: "This is the description of the last record.",
    createdAt: new Date().toLocaleString(),
  };
  var todayDate = new Date().toLocaleDateString('en-US', {
    month: "short",
    day: 'numeric'
  }).split(' ');

  return (
    <div className="container">
      {/* Блок со страйком */}
      <div className="strike-card">
        <div className="strike-count">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M12 22c-4.97 0-9-2.582-9-7v-.088C3 12.794 4.338 11.1 6.375 10c1.949-1.052 3.101-2.99 2.813-5l-.563-3l2.086.795c3.757 1.43 6.886 3.912 8.914 7.066A8.495 8.495 0 0 1 21 14.464V15c0 1.562-.504 2.895-1.375 3.965" /><path d="M12 22c-1.657 0-3-1.433-3-3.2c0-1.4 1.016-2.521 1.91-3.548L12 14l1.09 1.252C13.984 16.28 15 17.4 15 18.8c0 1.767-1.343 3.2-3 3.2" /></g></svg>            {user.strike}
        </div>
      </div>
      <div className="greeting">{greeting}, {user.name}!</div>

      <div className="content">
        
        <div className="random-fact-block">
            <div className="fact-title">
              <svg className="fact-icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L13.4302 8.31181C13.6047 8.96 13.692 9.28409 13.8642 9.54905C14.0166 9.78349 14.2165 9.98336 14.451 10.1358C14.7159 10.308 15.04 10.3953 15.6882 10.5698L21 12L15.6882 13.4302C15.04 13.6047 14.7159 13.692 14.451 13.8642C14.2165 14.0166 14.0166 14.2165 13.8642 14.451C13.692 14.7159 13.6047 15.04 13.4302 15.6882L12 21L10.5698 15.6882C10.3953 15.04 10.308 14.7159 10.1358 14.451C9.98336 14.2165 9.78349 14.0166 9.54905 13.8642C9.28409 13.692 8.96 13.6047 8.31181 13.4302L3 12L8.31181 10.5698C8.96 10.3953 9.28409 10.308 9.54905 10.1358C9.78349 9.98336 9.98336 9.78349 10.1358 9.54905C10.308 9.28409 10.3953 8.96 10.5698 8.31181L12 3Z" stroke="#ffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Did you know?</div>
            <div className="fact-text">Dreams can help you process emotions and experiences.</div>
        </div>
        <div className="new-record-block">
          <a href="/new" className="new-button">
            <div className="new-button-icon">
             <img src="pen.png" className="new-desktop-icon"alt="" />
            </div>
          </a>
        </div>
        {/* Блок с луной и датой */}
        <div className="moon-section">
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