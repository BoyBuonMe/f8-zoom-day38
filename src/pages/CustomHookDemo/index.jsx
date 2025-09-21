// import { useState } from "react";
import useApi from "@/hooks/useApi";
import useToggle from "@/hooks/useToggle";
// import styles from "./CustomHookDemo.module.scss";

function PostList() {
  const { data, loading, error, refetch } = useApi(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <button onClick={refetch}>Refetch Data</button>
      {data?.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}

function User() {
  const { data, loading, error, refetch } = useApi(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <button onClick={refetch}>Refetch Data</button>
      {data?.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

function Buttons({
  showPost,
  togglePost,
  setPost,
  showUser,
  toggleUser,
  setUser,
}) {
  return (
    <div>
      <button onClick={togglePost}>{showPost ? "Hide" : "Show"} Post</button>
      <button onClick={() => setPost(true)}>Force Show Post</button>

      <button onClick={toggleUser}>{showUser ? "Hide" : "Show"} User</button>
      <button onClick={() => setUser(true)}>Force Show User</button>
    </div>
  );
}

function CustomHookDemo() {
  const [showPost, togglePost, setPost] = useToggle(true);
  const [showUser, toggleUser, setUser] = useToggle(true);

  return (
    <>
      <Buttons
        showPost={showPost}
        togglePost={togglePost}
        setPost={setPost}
        showUser={showUser}
        toggleUser={toggleUser}
        setUser={setUser}
      />
      {showPost && <PostList />}
      {showUser && <User />}
    </>
  );
}

export default CustomHookDemo;
