import React from "react";
import Navbar from "../components/Navbar.jsx";
import Homecss from "./Home.css";
import Card from "../components/Cards.jsx";
import first from "../img/first.png";
import second from "../img/second.png";
import third from "../img/third.png";
import four from "../img/four.png";
import five from "../img/five.png";
import six from "../img/six.png";
import ai from "../img/rectangle.png";
import { useNavigate } from "react-router-dom";
const Home = () => {
   const navigate = useNavigate();
  const data = [
    {
      title: "Visual Pipeline Builder",
      description: "Design and orchestrate complex data pipelines with an intuitive drag-and-drop interface.",
      image:first,
    },
    {
      title: "Multi-Source Integration",
      description: "Connect to APIs, databases, CSVs, and more. Seamlessly ingest data from any source.",
      image: second,
    },
    {
      title: "Real-Time Transformations",
      description: "Clean, merge, and transform your data on the fly with powerful transformation nodes.",
      image: third,
    },
    {
      title: "Advanced Analytics",
      description: "Visualize your data with interactive dashboards and gain actionable insights.",
      image: four,
    },
    {
      title: "Monitoring & Logs",
      description: "Track pipeline performance, monitor jobs, and debug issues with comprehensive logs",
      image: five,
    },
    {
      title: "Cloud-Native Architecture",
      description: "Built for scale with modern cloud infrastructure and enterprise-grade security.",
      image: six,
    },
  ];
  return (
    <div>
      <Navbar />
      <div className="full-container">
      <h2 className="heading">Design, Build, and Orchestrate Your Data Pipelines with AI Powered Automation</h2>
      <p className="heading-para"> A unified platform for data engineers to ingest, transform store, and visualize data at scale. Build production-ready pipelines in minutes, not weeks.
     </p>
     <div className="landing-btns">
    <button className="start-trial-btn">Start Free Trial →</button>
    <button className="watch-demo-btn">Watch Demo</button>
    </div>
    <img src={ai} alt="ai" className="ai"/>
    <h2 className="heading-2">Everything You Need for Modern Data Engineering</h2>
    <p className="heading-para-2">Powerful features to streamline your entire data lifecycle
     </p>
    <div className="cards-container">
      {data.map((item, index) => (
        <Card
          key={index}
          title={item.title}
          description={item.description}
          image={item.image}
        />
      ))}
    </div> 
    </div>
     <div className="footer">
    <h2 className="footer-heading">Ready to Transform Your Data Workflow?</h2>
    <p className="footer-para"> Join hundreds of data teams building better pipelines</p>
    <button className="create-account-btn">Create Account →</button>
    <button className="create-account-btn" onClick={() => navigate("/chatbot")}>
      ChatBot
    </button>
     </div>
    <div className="copyright">© 2025 DataFlow Platform. All rights reserved.</div>
    </div>
    );
};
export default Home;