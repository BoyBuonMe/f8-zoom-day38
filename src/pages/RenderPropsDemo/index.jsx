import DataFetcher from "../../components/DataFetcher";
import styles from "./RenderPropsDemo.module.scss";

function RenderPropsDemo() {
  return (
    <div>
      <div>
        <DataFetcher url="https://jsonplaceholder.typicode.com/posts?_limit=5">
          {({ data, loading, error }) => {
            if (loading) return <div>Loading posts...</div>;
            if (error) return <div>Error: {error}</div>;
            return (
              <div>
                <h3>Posts</h3>
                {data?.map((post) => (
                  <div key={post.id} className={styles.post}>
                    {post.title}
                  </div>
                ))}
              </div>
            );
          }}
        </DataFetcher>
      </div>

      <div>
        <DataFetcher url="https://jsonplaceholder.typicode.com/users?_limit=5">
          {({ data, loading, error }) => {
            if (loading) return <div>Loading users...</div>;
            if (error) return <div>Error: {error}</div>;
            return (
              <div>
                <h3>Users</h3>
                {data?.map((user) => (
                  <div className={styles.user} key={user.id}>
                    {user.name} - {user.email}
                  </div>
                ))}
              </div>
            );
          }}
        </DataFetcher>
      </div>
    </div>
  );
}

export default RenderPropsDemo;
