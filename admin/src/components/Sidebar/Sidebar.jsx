import React from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        {/* items 1 */}
        <NavLink to='/add' className="sidebar-option">
          <img src={assets.add_icon} alt="add icon" />
          <p>Add item</p>
        </NavLink>
        {/* item 2 */}
          <NavLink to='/list' className="sidebar-option">
          <img src={assets.order_icon} alt="add icon" />
          <p>List Items</p>
        </NavLink>
        {/* item 3 */}
         <NavLink to='/orders' className="sidebar-option">
          <img src={assets.order_icon} alt="add icon" />
          <p>Order</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
