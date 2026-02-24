import { text } from "hyperapp";
import { div, h1, button } from "@hyperapp/html";
import { Navigate } from "../lib/navigator";

export const Home = state =>
  div({}, [
    h1({}, text("Home Page")),
    button({ onclick: [Navigate, "/about?hello=world"] }, text("About")),
    button({ onclick: [Navigate, "/todos"] }, text("Todos")),
    button({ onclick: [Navigate, "/pages/1"] }, text("Pages")),
  ]);
