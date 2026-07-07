parseDate = d3.timeParse("%b %d %Y")

stockData = FileAttachment("stocks.csv").csv({typed: true})

lineData = stockData
  .filter(d => d.symbol === "GOOG")
  .map(d => {
    const date = parseDate(d.date);

    return {
      symbol: d.symbol,
      dateNumber: date.getFullYear() + date.getMonth() / 12,
      year: date.getFullYear(),
      price: d.price
    };
  })
  .sort((a, b) => a.dateNumber - b.dateNumber)

  render2(
  gf.chart(lineData, {
    axes: {
      x: { title: "date" },
      y: { title: "price" }
    }
  })
    .flow(
      gf.scatter({
        by: "dateNumber",
        x: "dateNumber",
        y: "price"
      })
    )
    .mark(gf.blank())
    .connect(
      gf.line({
        stroke: "steelblue",
        strokeWidth: 1.5
      })
    ),
  {
    w: 500,
    h: 400
  }
)