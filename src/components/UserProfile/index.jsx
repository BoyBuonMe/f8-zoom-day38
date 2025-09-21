import withLoading from "../HOC";
import styles from "./UserProfile.module.scss";

const UserProfile = withLoading(() => {
  return (
    <div className={styles.wrapper}>
      <h3>User Profile</h3>
      <div className={styles.info}>
        <h4>
          <span>Name:</span> Vladimir Putin
        </h4>
        <h4>
          <span>Tel:</span> +123456789000
        </h4>
      </div>
    </div>
  );
});

export default UserProfile;

// Cách 2:

// const UserProfile = () => {...};
// export default withLoading(UserProfile);
