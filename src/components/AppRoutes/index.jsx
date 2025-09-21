import { BrowserRouter, HashRouter, Route, Routes } from "react-router";
import PerformanceDemo from "@/pages/PerformanceDemo";
import FocusDemo from "@/pages/FocusDemo";
import HocDemo from "@/pages/HocDemo";
import RenderPropsDemo from "@/pages/RenderPropsDemo";
import Home from "@/pages/Home";
import CustomHookDemo from "@/pages/CustomHookDemo";

export default function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="performance-demo" element={<PerformanceDemo />}></Route>
        <Route path="focus-demo" element={<FocusDemo />}></Route>
        <Route path="hoc-demo" element={<HocDemo />}></Route>
        <Route path="render-props-demo" element={<RenderPropsDemo />}></Route>
        <Route path="custom-hooks-demo" element={<CustomHookDemo />}></Route>
      </Routes>
    </HashRouter>
  );
}
