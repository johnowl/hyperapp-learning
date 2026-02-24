export const Navigate = (state, path) => [
  state,
  navigateEffect(path)
];

const navigateEffect = (path) => () => {
  if (window.location.pathname !== path) {
    window.history.pushState(null, "", path);
    dispatchEvent(new PopStateEvent("popstate"));
  }
}
