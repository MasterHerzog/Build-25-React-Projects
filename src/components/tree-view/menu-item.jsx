import React from "react";
import MenuList from "./menu-list";
import { FaMinus, FaPlus } from "react-icons/fa";
import "./styles.css";

export default function MenuItem({ item }) {
  const [displayChildren, setDisplayChildren] = React.useState({});

  function handleToggleChildren(getCurrentLabel) {
    setDisplayChildren({
      ...displayChildren,
      [getCurrentLabel]: !displayChildren[getCurrentLabel],
    });
  }

  return (
    <li className="menu-item-container">
      <div style={{ display: "flex", gap: "20px" }}>
        <p>{item.label}</p>
        {item.children && item.children.length > 0 ? (
          <span onClick={() => handleToggleChildren(item.label)}>
            {displayChildren[item.label] ? (
              <FaMinus color="black" size={12} />
            ) : (
              <FaPlus color="black" size={12} />
            )}
          </span>
        ) : null}
      </div>

      {item.children &&
      item.children.length > 0 &&
      displayChildren[item.label] ? (
        <MenuList list={item.children} />
      ) : null}
    </li>
  );
}
