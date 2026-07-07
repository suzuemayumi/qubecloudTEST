data = [
      {"city": "Seattle",  "month": "Apr", "precip": 2.68},
  {"city": "Seattle",  "month": "Aug", "precip": 0.87},
  {"city": "Seattle",  "month": "Dec", "precip": 5.31},
  {"city": "New York", "month": "Apr", "precip": 3.94},
  {"city": "New York", "month": "Aug", "precip": 4.13},
  {"city": "New York", "month": "Dec", "precip": 3.58},
  {"city": "Chicago",  "month": "Apr", "precip": 3.62},
  {"city": "Chicago",  "month": "Aug", "precip": 3.98},
  {"city": "Chicago",  "month": "Dec", "precip": 2.56}
    ];
    // average of percipitation, grouped by city 
  const aggregatedDataNotSorted = Array.from(d3.rollup(
    data,
    v => d3.mean(v, d => d.precip),
    d => d.city
  ), ([city, precip]) => ({ city, precip }));

  // make alphabetical
  const aggregatedData = aggregatedDataNotSorted.slice().sort((a,b) => d3.ascending(a.city, b.city));

// check that data transformations looks correct 
console.log((aggregatedData));


barChart = () => {
  // chart dimensions and margins 
  const width = 200;
  const height = 500;
  const marginTop = 30;
  const marginRight = 0;
  const marginBottom = 40;
  const marginLeft = 50;

  // declare x scale 
  const x = d3.scaleBand()
  .domain(aggregatedData.map(d => d.city))
  .range([marginLeft, width-marginRight])
  .padding(0.1);

  // declare y scale 
  const y = d3.scaleLinear().domain([0,4]).range([height-marginBottom, marginTop]);


  // create svg container 
  const svg = d3.create("svg")
  .attr("width", width)
  .attr("height", height)
  .attr("viewBox", [0, 0, width, height])
  .attr("style", "max-width: 100%; height: auto;");



  //add rect for each bar
  svg.append("g")
    .attr("fill", "steelblue")
    .selectAll()
    .data(aggregatedData)
    .join("rect")
    .attr("x", (d) => x(d.city))
    .attr("y", (d) => y(d.precip))
    .attr("height", (d) => y(0) - y(d.precip))
    .attr("width", x.bandwidth());

  // add x axis and label
    svg.append("g")
    .attr("transform", `translate(0,${height - marginBottom})`)
    .call(d3.axisBottom(x).tickSizeOuter(0))
    .call(g => g.append("text")
    .attr("x", (width - marginLeft - marginRight) / 2 + marginLeft)
    .attr("y", 35)
    .attr("text-anchor", "middle")
    .attr("font-weight", "bold")
    .attr("fill", "currentColor")
    .text("City"));

  // add y axis and label 
    svg.append("g")
      .attr("transform", `translate(${marginLeft},0)`)
      .call(d3.axisLeft(y))
      .call(g=>g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -(height / 2) + 5)
      .attr("y", -29)
      .attr("fill", "currentColor")
      .attr("font-weight", "bold")
      .attr("text-anchor", "middle")
      .attr("font-size", "11px")
      .text("Average precipitation"));
  

  
  return svg.node();
}

document.body.appendChild(barChart());