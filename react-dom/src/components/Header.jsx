
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";

function Header() {

  const { cart } = useContext(CartContext);

  return (
    <nav>

      <Link to="/">Home</Link> |

      <Link to="/products">Products</Link>

      <h3>Cart: {cart}</h3>

    </nav>
  );
}

export default Header;
