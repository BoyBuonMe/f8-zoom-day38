import { Link } from "react-router";
import styles from "./Home.module.scss";

export default function Home() {
  const pages = [
    {
      path: "/",
      title: "Home",
    },
    {
      path: "performance-demo",
      title: "Performance Demo",
    },
    {
      path: "focus-demo",
      title: "Focus Demo",
    },
    {
      path: "hoc-demo",
      title: "HOC Demo",
    },
    {
      path: "render-props-demo",
      title: "RenderProp Demo",
    },
    {
      path: "custom-hooks-demo",
      title: "CustomHooks Demo",
    },
  ];
  return (
    <div className={styles.wrapper}>
      {pages.map((page, index) => (
        <Link key={index} to={page.path}>
          {page.title}
        </Link>
      ))}
    </div>
  );
}
