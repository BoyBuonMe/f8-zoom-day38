import withLoading from "../HOC"
import styles from "./ProductList.module.scss";

// eslint-disable-next-line react-refresh/only-export-components
function ProductList() {
    const products = ['iPhone', 'Samsung', 'Xiaomi'];
    return <div className={styles.wrapper}>
        <h3>Products</h3>
        <div className={styles.info}>
            {products.map((product, index) => (
                <p key={index}>{product}</p>
            ))}
        </div>
    </div>
}

// eslint-disable-next-line react-refresh/only-export-components
export default withLoading(ProductList);