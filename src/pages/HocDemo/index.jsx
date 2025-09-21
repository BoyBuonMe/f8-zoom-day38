import { useState } from "react";
import ProductList from "../../components/ProductList";
import UserProfile from "../../components/UserProfile";
import styles from "./HocDemo.module.scss";

function HocDemo() {
  const [userLoading, setUserLoading] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  return (
    <>
      <div className={styles.wrapper}>
        <div>
          <button onClick={() => setUserLoading(!userLoading)}>
            Toggle Users
          </button>
          <UserProfile isLoading={userLoading} />
        </div>
        <div>
          <button onClick={() => setProductLoading(!productLoading)}>
            Toggle Products
          </button>
          <ProductList isLoading={productLoading} />
        </div>
      </div>
    </>
  );
}

export default HocDemo;
