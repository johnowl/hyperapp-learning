import * as Pages from "./pages";
import { appWithRouter } from "./lib/router";

const routes = {
  "/": Pages.Home,
  "/about": Pages.About,
  "/todos": Pages.Todos,
  "/pages/{id}": Pages.Page,
  "/pages/5": Pages.About,
};

appWithRouter({
  node: document.body
}, routes);
