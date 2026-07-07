parseDate = d3.timeParse("%b %d %Y")

stockData = FileAttachment("stocks.csv").csv({typed: true})

goog = stockData
  .filter(d => d.symbol === "GOOG")
  .map(d => ({
    ...d,
    date: parseDate(d.date)
  }))

lineChart = {
  const width = 500;
  const height = 400;
  const marginTop = 20;
  const marginRight = 30;
  const marginBottom = 30;
  const marginLeft = 50;

  const x = d3.scaleUtc(d3.extent(goog, d => d.date), [marginLeft, width - marginRight]);

  const y = d3.scaleLinear([0, 800], [height - marginBottom, marginTop]);

  const line = d3.line()
      .x(d => x(d.date))
      .y(d => y(d.price));

  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height])
      .attr("style", "max-width: 100%; height: auto; height: intrinsic;");

  svg.append("g")
  .attr("transform", `translate(0,${height - marginBottom})`)
  .call(
    d3.axisBottom(x)
      .ticks(d3.utcYear.every(1))
      .tickFormat(d3.utcFormat("%Y"))
  )
  .call(g => g.selectAll(".tick line").clone()
      .attr("y2", -height + marginTop + marginBottom)
      .attr("stroke-opacity", 0.1)
  )
  .call(g => g.append("text")
      .attr("x", width / 2)
      .attr("y", marginBottom - 5)
      .attr("fill", "currentColor")
      .attr("text-anchor", "middle")
      .attr("font-weight", "bold")
      .text("date")
  );


  svg.append("g")
      .attr("transform", `translate(${marginLeft},0)`)
      .call(d3.axisLeft(y).tickValues(d3.range(0, 801, 100)))
      .call(g => g.selectAll(".tick line").clone()
          .attr("x2", width - marginLeft - marginRight)
          .attr("stroke-opacity", 0.1))
      .call(g => g.append("text")
          .attr("transform", "rotate(-90)")
          .attr("x", -(height / 2))
          .attr("y", -35)
          .attr("fill", "currentColor")
          .attr("font-weight", "bold")
          .attr("text-anchor", "middle")
          .text("price"))

  svg.append("path")
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 1.5)
      .attr("d", line(goog));

  return svg.node();
}

