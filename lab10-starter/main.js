/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";


/* Collect the four state panels, as in Lab 9. */
const panels = {
    loading: document.querySelector("#state-loading"),
    loaded: document.querySelector("#state-loaded"),
    empty: document.querySelector("#state-empty"),
    error: document.querySelector("#state-error")
};

const errorMessage = document.querySelector("#error-message");
const loadButton = document.querySelector("#load");

/* show(state) — toggle d-none so exactly one panel is visible. */
function show(state) {
    for (const key in panels) {
        panels[key].classList.add("d-none");
    }

    panels[state].classList.remove("d-none");
}

/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */

function card(trail) {
    const col = document.createElement("div");
    col.className ="col";

    const item = document.createElement("div");
    item.className = "card h-100";

    const body = document.createElement("div");
    body.className = "card-body";

    const title =document.createElement("h2");
    title.className = "h5";
    title.textContent =trail.name;

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent= `${trail.km} km · ${trail.rating} · ${trail.gain} m`;

    body.append(title, description);
    item.append(body);
    col.append(item);

    return col;
}
/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/
async function load(url) {
    await withState(url, {
        onLoading: () => {
            show("loading");
        },

        onLoaded: (trails) => {
            panels.loaded.textContent = "";

            for (const trail of trails) {
                panels.loaded.append(card(trail));
            }


            show("loaded");
        },
        onEmpty: () => {
            show("empty");
        },
        onError: (message) => {
            errorMessage.textContent = message;
            show("error");
        }


    });
}
const url = "data/trails.json";

loadButton.addEventListener("click", () => {
    load(url);
});

load(url);