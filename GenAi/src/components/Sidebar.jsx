import './Sidebar.css';
import Sidebarlogo from "../img/Sidebar_logo.png";
const Sidebar = () => {
  return (
    <div className="sidebar">
    <div className="sidebar-logo">
    <img src={Sidebarlogo} className="logo" />
  </div>

      {/* Menu */}
      <ul className="sidebar-menu">
        <li className="active">Pipelines</li>
        <li>Transformations</li>
        <li>Storage</li>
        <li>Analytics</li>
        <li>Monitoring</li>
        <li>Profile</li>
      </ul>
      <div className="sidebar-user">
        <div className="avatar">S</div>
        <div>
          <p className="name">Sownthari</p>
          <p className="email">sownthari@payoda.com</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;