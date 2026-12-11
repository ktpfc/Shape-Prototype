import { createRoot } from "react-dom/client";

// Images are linked relatively (assets/...), so drop a trailing slash ("/task-2/" → "/task-2")
// before anything loads. (A <base> tag would do the same but breaks SVG gradients in Safari and Firefox.)
// The home page keeps its slash when the app sits in a sub-folder (GitHub Pages: /Shape-Prototype/), so assets/... still resolves inside it.
{
  const base = import.meta.env.BASE_URL;
  const { pathname, search, hash } = window.location;
  const target = pathname.replace(/\/+$/, "") === base.replace(/\/+$/, "") ? base : pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (target !== pathname) window.history.replaceState(null, "", target + search + hash);
}
import App from "./App";
import "./styles/ta.css";
import "./styles/shape.css";

// Search results use variant B of the search enhancements prototype: the search field stays, with an "Ask a follow-up" chip under it.
document.documentElement.dataset.variant = "b";
document.documentElement.classList.add("is-served");
createRoot(document.getElementById("root")!).render(<App />);
