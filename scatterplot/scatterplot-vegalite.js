// remove const graph = in the website editor for it to work
// const graph = 
{
  "$schema": "https://vega.github.io/schema/vega-lite/v6.json",
  "description": "A scatterplot showing horsepower and miles per gallons for various cars.",
  "data": {"url": "data/cars.json"},
  "mark": "point",
  "encoding": {
    "x": {"field": "Horsepower", "type": "quantitative", "axis" : {"grid":false}},
    "y": {"field": "Miles_per_Gallon", "type": "quantitative", "axis" : {"grid":false}}
  }, "config": {
    "view": {
      "stroke": null
    }
  }
}
//delete the vegaEmbed thing below for website editor to work
// vegaEmbed("#vis2", graph);