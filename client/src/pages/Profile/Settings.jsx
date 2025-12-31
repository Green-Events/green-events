const Settings = () => {
  return (
    <div className="settings">
      <h4>Account Setting</h4>

      <div className="setting-section">
        <h5>Basic Info</h5>

        <div className="setting-row">
          <span>Profile picture</span>
          <span className="action">Upload new picture</span>
        </div>

        <div className="setting-row">
          <span>Name</span>
          <span>Shwetha Mandakini</span>
        </div>

        <div className="setting-row">
          <span>Date of Birth</span>
          <span>2003.06.10</span>
        </div>

        <div className="setting-row">
          <span>Student ID</span>
          <span>123456</span>
        </div>

        <div className="setting-row">
          <span>Email</span>
          <span>123456@gmail.com</span>
        </div>
      </div>

      <div className="setting-section">
        <h5>Account Info</h5>

        <div className="setting-row">
          <span>Username</span>
          <span>shwetha123</span>
        </div>

        <div className="setting-row">
          <span>Password</span>
          <span>••••••••</span>
        </div>
      </div>
    </div>
  );
};

export default Settings;
