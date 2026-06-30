import { chart, circle, layer, scatter } from "gofish-graphics";
import data from "vega-datasets";

(async () => {
  const container = document.getElementById("app");

  const carsRaw = await data["cars.json"]();

  // Vega-Lite spec uses non-zero baselines; GoFish infers domains from data by default.
  // Filter nulls to avoid invalid positions.
  const cars = carsRaw
    .filter(
      (d) =>
        d["Horsepower"] != null &&
        d["Miles_per_Gallon"] != null
    )
    .map((d, i) => ({ ...d, id: i }));




      chart(cars, {axes: true})
        .flow(
          scatter({ by: "id", 
            x: "Horsepower",
            y: "Miles_per_Gallon"
                    
          })
        )
        .mark(
          circle({
            r: 3,
            stroke: "steelblue",
            strokeWidth: 2.2,
            fill: "none",
            opacity: 0.4
          })
  
  ).render(container, { w: 300, h: 300 });
})();