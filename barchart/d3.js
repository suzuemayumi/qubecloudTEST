barData = [
  { letter: "A", frequency: 28 },
  { letter: "B", frequency: 55 },
  { letter: "C", frequency: 43 },
  { letter: "D", frequency: 91 },
  { letter: "E", frequency: 81 },
  { letter: "F", frequency: 53 },
  { letter: "G", frequency: 19 },
  { letter: "H", frequency: 87 },
  { letter: "I", frequency: 52 }
];

barChart = {
  const width = 400;
  const height = 500;
  const marginTop = 30;
  const marginRight = 0;
  const marginBottom = 40;
  const marginLeft = 50;

  const sortedData = barData.slice().sort((a, b) => d3.ascending(a.letter, b.letter));

  const x = d3.scaleBand()
      .domain(sortedData.map(d => d.letter))
      .range([marginLeft, width - marginRight])
      .padding(0.1);
  
  const y = d3.scaleLinear()
      .domain([0, 100])
      .nice()
      .range([height - marginBottom, marginTop]);

  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height])
      .attr("style", "max-width: 100%; height: auto;");

  svg.append("g")
      .attr("fill", "steelblue")
    .selectAll()
    .data(sortedData)
    .join("rect")
      .attr("x", d => x(d.letter))
      .attr("y", d => y(d.frequency))
      .attr("height", d => y(0) - y(d.frequency))
      .attr("width", x.bandwidth());

  svg.append("g")
      .attr("transform", `translate(0,${height - marginBottom})`)
      .call(d3.axisBottom(x).tickSizeOuter(0))
      .call(g => g.append("text")
          .attr("x", (width - marginLeft - marginRight) / 2 + marginLeft)
          .attr("y", 35)
          .attr("fill", "currentColor")
          .attr("text-anchor", "middle")
          .attr("font-weight", "bold")
          .text("Letter"));

  svg.append("g")
      .attr("transform", `translate(${marginLeft},0)`)
      .call(d3.axisLeft(y))
      .call(g => g.select(".domain").remove())
      .call(g => g.append("text")
          .attr("transform", "rotate(-90)")
          .attr("x", -(height / 2))
          .attr("y", -35)
          .attr("fill", "currentColor")
          .attr("font-weight", "bold")
          .attr("text-anchor", "middle")
          .text("Count"))

  return svg.node();
}