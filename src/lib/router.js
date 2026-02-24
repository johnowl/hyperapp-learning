import { NotFound } from "../pages/NotFound";
import { app } from "hyperapp";

const buildRouteTree = (routes) => {
  const root = { path: "", isVariable: false, variable: null, handler: null, children: {} };
  for (const pattern in routes) {
    const segments = pattern.split("/").filter(Boolean);
    let node = root;
    for (const segment of segments) {
      const isVariable = segment.startsWith("{") && segment.endsWith("}");
      const variable = isVariable ? segment.slice(1, -1) : null;

      // Check for multiple variables at the same level
      if (isVariable) {
        for (const key in node.children) {
          if (node.children[key].isVariable) {
            throw new Error(
              `Multiple variable segments at the same level are not allowed: {${node.children[key].variable}} and {${variable}} in pattern "${pattern}"`
            );
          }
        }
      }

      if (!node.children[segment]) {
        node.children[segment] = {
          path: segment,
          isVariable,
          variable,
          handler: null,
          children: {}
        };
      }
      node = node.children[segment];
    }
    node.handler = routes[pattern];
  }
  return root;
};

const matchRouteTree = (node, segments, params = {}) => {
  if (segments.length === 0) {
    return node.handler ? { handler: node.handler, params } : null;
  }
  const [segment, ...rest] = segments;

  // 1. Try fixed match first
  if (node.children[segment]) {
    const match = matchRouteTree(node.children[segment], rest, params);
    if (match) return match;
  }

  // 2. Try variable match (only one allowed per level)
  for (const key in node.children) {
    const child = node.children[key];
    if (child.isVariable) {
      params[child.variable] = segment;
      const match = matchRouteTree(child, rest, params);
      if (match) return match;
      delete params[child.variable]; // Clean up if not matched
    }
  }

  return null;
};

const onPopState = (dispatch) => {
  const handler = () => dispatch(UpdateRouterState);
  window.addEventListener("popstate", handler);
  return () => window.removeEventListener("popstate", handler);
};

const parseQuery = (search) => {
  const params = {};
  new URLSearchParams(search).forEach((value, key) => {
    params[key] = value;
  });
  return params;
}

const RouterView = (state) => {
  const { routes, path } = state.router;
  const segments = path.split("/").filter(Boolean);
  const match = matchRouteTree(routes, segments);
  return match ? match.handler(state, match.params) : NotFound(state);
}

export const UpdateRouterState = (state) => (
  { ...state, router: { ...state.router, ...getPathAndQuery() } }
)

const getPathAndQuery = () => {
  const { pathname, search } = window.location;
  return {
    path: pathname,
    query: parseQuery(search)
  };
}

export const appWithRouter = (options, routes) => {
  const originalSubscriptions = options.subscriptions;
  const routeTree = buildRouteTree(routes);
  const routerSate = { routes: routeTree, ...getPathAndQuery() };

  return app( {
    init: { ...options.init, router: routerSate } ,
    view: RouterView,
    node: options.node,
    subscriptions: state => [
          ...(originalSubscriptions ? originalSubscriptions(state) : []),
          [onPopState]
        ]
    })
}
