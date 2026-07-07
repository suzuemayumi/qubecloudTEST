// remove const graph = in the website editor for it to work
// const graph = 
{
 "$schema": "https://vega.github.io/schema/vega-lite/v6.json",
 "description": "A bar chart.",
 "width" : 150,
 "height" : 430,
 "data": {
   "values": [
     {"city": "Seattle",  "month": "Apr", "precip": 2.68},
 {"city": "Seattle",  "month": "Aug", "precip": 0.87},
 {"city": "Seattle",  "month": "Dec", "precip": 5.31},
 {"city": "New York", "month": "Apr", "precip": 3.94},
 {"city": "New York", "month": "Aug", "precip": 4.13},
 {"city": "New York", "month": "Dec", "precip": 3.58},
 {"city": "Chicago",  "month": "Apr", "precip": 3.62},
 {"city": "Chicago",  "month": "Aug", "precip": 3.98},
 {"city": "Chicago",  "month": "Dec", "precip": 2.56}
   ]
 },
 "mark": "bar",
 "encoding": {
   "x": { "field": "city", "type": "nominal", "axis" : {"labelAngle" : 0, "title" : "City"}}
 ,
   "y":  {"aggregate" : "average", "field": "precip", "axis" : {"grid" : false, "labelAngle" : 0, "title" : "Average precipitation"}
   }
   }, 
   "config": {
    "view": {
      "stroke": null
    }
  }
}
//delete the vegaEmbed thing below for website editor to work
// vegaEmbed("#vis", graph);
