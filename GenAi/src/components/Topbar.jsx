import './Topbar.css';

const Topbar = () => {
  return (
    <div className="topbar">
      
      {/* Search */}
      <input
        type="text"
        placeholder="Search Pipelines, Jobs, logs..."
        className="search-input"
      />
      {/* Right user */}
      <div className="topbar-user">
        <div className="avatar-small">S</div>
        <span>Sownthari</span>
      </div>

    </div>
  );
};

export default Topbar;