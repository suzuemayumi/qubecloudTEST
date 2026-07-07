function render2(spec, options = {}) {
  const root = document.createElement("div");
  spec.render(root, options);
  return root;
}

gf = import("https://esm.sh/gofish-graphics@nightly")

letterData = [
  { letter: "A", value: 28 },
  { letter: "B", value: 55 },
  { letter: "C", value: 43 },
  { letter: "D", value: 91 },
  { letter: "E", value: 81 },
  { letter: "F", value: 53 },
  { letter: "G", value: 19 },
  { letter: "H", value: 87 },
  { letter: "I", value: 52 }
];

render2(
  gf.chart(letterData,  {axes: {
    x: {title : "Letter"},
    y: {title : "Count"}
  }})
    .flow(
      gf.spread({ by: "letter", dir: "x" })
    )
    .mark(
      gf.rect({ h: "value" })
    ),
  { w: 400, h: 300, axes: true }
);