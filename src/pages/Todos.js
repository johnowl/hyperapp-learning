import { text } from "hyperapp";
import { div, h1, button, pre } from "@hyperapp/html";
import { FetchJson } from "../lib/http";
import { Navigate } from "../lib/navigator"

const GotTodos = (state, todos) => ({ ...state, todos, error: null });
const GotError = (state, error) => ({ ...state, error });

const FetchTodos = (state) => ([
  FetchJson,
  {
    url: "/api/todos",
    onSuccess: GotTodos,
    onError: GotError,
  }
]);

export const Todos = (state) =>
  div({}, [
    h1({}, text("Hello world!")),
    button({ onclick: FetchTodos }, text("Fetch Todos")),
    button({ onclick: [Navigate, "/"] }, text("Home")),
    state.error && div({}, text("Error: " + state.error)),
    state.todos && pre({}, text(JSON.stringify(state.todos, null, 2))),
  ]);
