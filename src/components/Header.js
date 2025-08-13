import Button from "./Button";
import { useLocation } from "react-router-dom";


const Header = ({ title = "Give Header", onAddButton, showAdd }) => {
  const location =  useLocation();
  return (
    <header className="header">
      <h1>{title}</h1>
      {  location.pathname === '/' &&
      <Button
        color={showAdd ? "red" : "green"}
        text={showAdd ? "Close" : "Add"}
        onClick={onAddButton}
      />}
    </header>
  );
};

export default Header;
