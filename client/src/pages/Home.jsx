import "./../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Background Overlay */}
      <div className="overlay"></div>

      {/* Hero Section */}
      <div className="home-container">

        {/* Left Side */}

        <div className="home-left">

          <span className="tag">
            💰 Smart Expense Tracker
          </span>

          <h1>
            Manage Your
            <br />
            Expenses
            <span> Smarter</span>
          </h1>

          <p>
            Track every expense, analyze your spending,
            upload receipts, generate reports and stay
            financially organized with one powerful
            dashboard.
          </p>

          <div className="buttons">

            <Link to="/login">
              <button className="login-btn">
                Login
              </button>
            </Link>

            <Link to="/register">
              <button className="register-btn">
                Register
              </button>
            </Link>

          </div>

        </div>

        {/* Right Side */}

        <div className="home-right">

          <div className="glass-card">

            <h2>Today's Summary</h2>

            <div className="summary">

              <div>
                <h3>₹12,500</h3>
                <p>Total Balance</p>
              </div>

              <div>
                <h3>₹3,420</h3>
                <p>Expenses</p>
              </div>

              <div>
                <h3>₹9,080</h3>
                <p>Remaining</p>
              </div>

            </div>

          </div>

        </div>

      </div>
            {/* Footer */}

      <footer className="footer">

        <div className="footer-container">

          {/* About */}

          <div className="footer-section">

            <h2>💰 Expense Tracker</h2>

            <p>
              Smart, Secure and Simple expense management
              platform that helps you stay on top of your
              finances with reports, reminders and receipt
              uploads.
            </p>

          </div>

          {/* Quick Links */}

          <div className="footer-section">

            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>

          </div>

          {/* Features */}

          <div className="footer-section">

            <h3>Features</h3>

            <p>✔ Expense Tracking</p>
            <p>✔ Monthly Reports</p>
            <p>✔ Receipt Upload</p>
            <p>✔ Bill Reminders</p>
            <p>✔ Secure Authentication</p>

          </div>

        </div>

        <div className="footer-bottom">

          © 2026 Expense Tracker | Built with React • Node.js • Express • MongoDB

        </div>

      </footer>

    </div>
  );
}

export default Home;