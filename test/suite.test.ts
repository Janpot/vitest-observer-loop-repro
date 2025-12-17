import { it } from "vitest";

window.addEventListener("error", (event) => {
  // console.error("Error captured:", event.message);
});

it("foo", async () => {
  const divElem = document.createElement("div");
  divElem.style.width = "100px";
  divElem.style.height = "100px";
  document.body.appendChild(divElem);

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      entry.target.style.width = `${entry.contentBoxSize[0].inlineSize + 10}px`;
    }
  });

  resizeObserver.observe(divElem);
  await new Promise((resolve) => setTimeout(resolve, 1000));
  resizeObserver.unobserve(divElem);
});
