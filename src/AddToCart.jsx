
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AddToCart = () => {

  const {  count } = useSelector((state) => state.products);

  

  const buttonStyle = {
    position: "relative",
    backgroundColor: "#006989",
    border: "none",
    color: "white",
    padding: "7px",
    borderRadius: "8px",
    fontSize: "19px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const countStyle = {
    position: "absolute",
    top: "1px",
    right: "-6px",
    backgroundColor: "#ff4444",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "bold",
  };

  const iconStyle = {
    fontSize: "18px",
  };

  return (
    <div>
      <Link to="/cart">
      
        <button style={buttonStyle}>
      <span style={iconStyle} >🛒</span>
      
      { <span style={countStyle} >{count}</span>}
    </button>
    </Link>
    </div>
  
   
  );
};

export default AddToCart;


