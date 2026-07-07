// remove const graph = in the website editor for it to work
// const graph2 = 
{
  "$schema": "https://vega.github.io/schema/vega/v6.json",
  "description": "A bar chart.",
  "background": "white",
  "padding": 5,
  "width": 150,
  "height": 430,
  "style": "cell",
  "data": [
    {
      "name": "source_0",
      "values": [
        {"city": "Seattle", "month": "Apr", "precip": 2.68},
        {"city": "Seattle", "month": "Aug", "precip": 0.87},
        {"city": "Seattle", "month": "Dec", "precip": 5.31},
        {"city": "New York", "month": "Apr", "precip": 3.94},
        {"city": "New York", "month": "Aug", "precip": 4.13},
        {"city": "New York", "month": "Dec", "precip": 3.58},
        {"city": "Chicago", "month": "Apr", "precip": 3.62},
        {"city": "Chicago", "month": "Aug", "precip": 3.98},
        {"city": "Chicago", "month": "Dec", "precip": 2.56}
      ]
    },
    {
      "name": "data_0",
      "source": "source_0",
      "transform": [
        {
          "type": "aggregate",
          "groupby": ["city"],
          "ops": ["average"],
          "fields": ["precip"],
          "as": ["average_precip"]
        },
        {
          "type": "filter",
          "expr": "isValid(datum[\"average_precip\"]) && isFinite(+datum[\"average_precip\"])"
        }
      ]
    }
  ],
  "marks": [
    {
      "name": "marks",
      "type": "rect",
      "style": ["bar"],
      "from": {"data": "data_0"},
      "encode": {
        "update": {
          "fill": {"value": "#4c78a8"},
          "ariaRoleDescription": {"value": "bar"},
          "description": {
            "signal": "\"city: \" + (isValid(datum[\"city\"]) ? isArray(datum[\"city\"]) ? join(datum[\"city\"], ' ') : datum[\"city\"] : \"\"+datum[\"city\"]) + \"; Average of precip: \" + (format(datum[\"average_precip\"], \"\"))"
          },
          "x": {"scale": "x", "field": "city"},
          "width": {"signal": "max(0.25, bandwidth('x'))"},
          "y": {"scale": "y", "field": "average_precip"},
          "y2": {"scale": "y", "value": 0}
        }
      }
    }
  ],
  "scales": [
    {
      "name": "x",
      "type": "band",
      "domain": {"data": "data_0", "field": "city", "sort": true},
      "range": [0, {"signal": "width"}],
      "paddingInner": 0.1,
      "paddingOuter": 0.05
    },
    {
      "name": "y",
      "type": "linear",
      "domain": {"data": "data_0", "field": "average_precip"},
      "range": [{"signal": "height"}, 0],
      "nice": true,
      "zero": true
    }
  ],
  "axes": [
    {
      "scale": "x",
      "orient": "bottom",
      "grid": false,
      "title": "City",
      "labelAngle": 0,
      "labelBaseline": "top",
      "zindex": 0
    },
    {
      "scale": "y",
      "orient": "left",
      "grid": false,
      "title": "Average precipitation",
      "labelAngle": 0,
      "labelAlign": "right",
      "labelOverlap": true,
      "tickCount": {"signal": "ceil(height/40)"},
      "zindex": 0
    }
  ],
  "config": {"style": {"cell": {"stroke": null}}}
}
//delete the vegaEmbed thing below for website editor to work
// vegaEmbed("#vis2", graph2);