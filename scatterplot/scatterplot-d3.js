// set the dimensions and margins of the graph
const margin = {top: 10, right: 30, bottom: 30, left: 60},
        width = 460 - margin.left - margin.right,
        height = 400 - margin.top - margin.bottom;




// append the svg object to the body of the page
const svg = d3.select("#my_dataviz")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

//Read the data
d3.json("https://raw.githubusercontent.com/vega/vega/refs/heads/main/docs/data/cars.json").then(function(data) {
    //remove null data 
    const validData = data.filter(d =>
    d.Horsepower !== null &&
    d.Miles_per_Gallon !== null
    );
    // Add X axis
    const x = d3.scaleLinear()
    .domain([0, 240])
    .range([ 0, width ]);
    svg.append("g")
    .attr("transform", `translate(0, ${height})`)
    .call(d3.axisBottom(x)
    .tickFormat(d => d % 40 === 0 ? d : ""))
    .call(g => g.append("text")
    .attr("x", (width - margin.left - margin.right) / 2 + margin.left)
    .attr("y", 27)
    .attr("text-anchor", "middle")
    .attr("font-weight", "bold")
    .attr("fill", "currentColor")
    .text("Horsepower"));

    // Add Y axis
    const y = d3.scaleLinear()
    .domain([0, 50])
    .range([ height, 0]);
    svg.append("g")
    .call(d3.axisLeft(y))
    .call(g=>g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -(height / 2) + 2)
      .attr("y", -29)
      .attr("fill", "currentColor")
      .attr("font-weight", "bold")
      .attr("text-anchor", "middle")
      .attr("font-size", "11px")
      .text("Miles_per_Gallon"));

    // Add dots
    svg.append('g')
    .selectAll("circle")
    .data(validData)
    .join("circle")
        .attr("cx", function (d) { return x(d.Horsepower); } )
        .attr("cy", function (d) { return y(d.Miles_per_Gallon); } )
        .attr("r", 3)
        .style("fill", "none")
        .attr("stroke", "#4e79a7")
        .attr("stroke-width", 2)
        .attr("opacity", 0.6)

})