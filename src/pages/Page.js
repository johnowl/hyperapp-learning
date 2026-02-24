import { text } from "hyperapp";
import { div, h1, button, pre } from "@hyperapp/html";
import { Navigate } from "../lib/navigator";

export const Page = (state, params) =>
  div({}, [
    h1({}, text("Page " + params.id)),
    pre({}, text(JSON.stringify(params, null, 2))),
    button({ onclick: [Navigate, `/pages/${Number(params.id) - 1}`] }, text("Previous")),
    button({ onclick: [Navigate, "/"] }, text("Home")),
    button({ onclick: [Navigate, `/pages/${Number(params.id) + 1}`] }, text("Next")),
  ]);
