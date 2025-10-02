import { BiFontFamily } from "react-icons/bi";
import { FiAlignJustify } from "react-icons/fi";
import { FiX } from "react-icons/fi";

function Header() {
  const headerNav = {
    background: "linear-gradient(45deg, #5188fff8, #b48dff)",
    fontFamily: "sans-serif",
  };

  const logonav = {
    display: "flex",
    justifyContent: "space-evenly",
    gap: "600px",
    alignItems: "center",
    padding: 0,
  };

  const logo = {
    fontSize: "39px",
    fontWeight: 700,
    color: "white",
    
  };

  const menuBar = {
    display: "none",
  };

  const menuIcon = {
    cursor: "pointer",
    zIndex: 1001,
  };

  const closeIcon = {
    cursor: "pointer",
    display: "block",
    color: "white",
  };

  const ulNav = {
    position: "fixed",
    top: 0,
    left: "-250px",
    width: "250px",
    height: "100%",
    backgroundColor: "black",
    color: "white",
    padding: 0,
    transition: "left 0.3s ease",
    zIndex: 1000,
    lineHeight: "50px",

  };
  const ul = {
    listStyle: "none",
    fontSize: "26px",
  }

  return (
    <header>
      <div style={headerNav} className="header-nav">
        <div style={logonav} className="logo-nav">
          <h3 style={logo} className="logo">Buzz</h3>
          <nav>
            <input type="checkbox" id="sidebar-toggle" style={menuBar} />
            <label htmlFor="sidebar-toggle" style={menuIcon} className="toggle" >
              <FiAlignJustify size={30} color="white"  />
            </label>

           
          </nav>
        </div>
      </div>


      <style>
        {`
          #sidebar-toggle:checked ~ .ul-nav {
            left: 0 !important;
          }
        `}
      </style>
    </header>
  );
}

export default Header;