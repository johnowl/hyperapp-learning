import { text } from "hyperapp";
import { div, h1, button } from "@hyperapp/html";
import { Navigate } from "../lib/navigator";

export const NotFound = state =>
  div({}, [
    h1({}, text("Not Found")),
    button({ onclick: [Navigate, "/"] }, text("Home")),
  ])
