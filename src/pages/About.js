import { text } from "hyperapp";
import { div, h1, button, pre } from "@hyperapp/html";
import { Navigate } from "../lib/navigator";

export const About = state =>
  div({}, [
    h1({}, text("About Page")),
    button({ onclick: [Navigate, "/"] }, text("Home")),
    button({ onclick: [Navigate, "/todos?all=true"] }, text("Todos")),
    pre({}, text(JSON.stringify(state.router.query, null, 2)))
  ]);
