const fetchJsonEffect =
  ({ url, onSuccess, onError }) =>
  (dispatch) => {
    fetch(url)
      .then((r) => r.json())
      .then((data) => dispatch(onSuccess, data))
      .catch((e) => dispatch(onError, e.message));
  };


export const FetchJson = (state, payload) => ([
    state,
    fetchJsonEffect(payload)
  ]);
