import * as d3 from 'd3';
import { useEffect } from 'react';
import {useSeparateData} from "./useData";


const Chart = ({height, width, data, title}) => {

	// extracting each dataset using array destructuring
	const [singleLineData, multiLineData] = useSeparateData(data);
	const margin = { top: 20, right: 50, bottom: 50, left: 50 };

	useEffect(() => {
		
		drawSingleLine(singleLineData);
		drawMultiLine(multiLineData);

		return () => {

			d3.selectAll("#container .single-line--svg").remove();
	    d3.selectAll("#container .multi-line--svg").remove();

		}
	}
	,[data]);

	// prepare the canvas for each chart
	const setCanvas = (margin, isSingleLine) => {
		return d3.select('#container')
					.append("svg")
					.attr("width", width + margin.left + margin.right)
					.attr("height", height + margin.top + margin.bottom)
					.attr("class", `${isSingleLine ? 'single-line--svg' : 'multi-line--svg'}`)
					.append("g")
					.attr("transform", `translate(${margin.left}, ${margin.top})`);
	}

	// set the scale (x or y)
	const setScale = (domainExtent, minRange, maxRange) => {
		return d3.scaleLinear()
			.domain(domainExtent)
			.range([minRange, maxRange]);
	}

	// set x axis
	const setXAxis = (svg, x, translateX, translateY) => {
		svg.append("g")
		.attr("transform", `translate(${translateX}, ${translateY})`)
		.call(d3.axisBottom(x).ticks(5));
	}

	// set y axis
	const setYAxis = (svg, y, translateX, translateY) => {
		svg.append("g")
		.attr("transform", `translate(${translateX}, ${translateY})`)
		.call(d3.axisLeft(y));
	}

	// base line generation function
	const generateLine = (x, y) => {
		return d3.line()
				.x(d => x(d.timestamp))
				.y(d => y(d.value))
				.defined(d => d.value !== null);  // skip null values
	}

	// draw the title above each chart respectively
	const drawTitle = (svg, title, margin) => {
		svg.append("text")
			.attr("x", (width / 2))             
			.attr("y", 0)
			.attr("text-anchor", "middle")  
			.style("font-size", "16px") 
			.text(title.toUpperCase());
	}

	// function to draw single lines
	const drawSingleLine = (data) => {
		// SINGLE LINE
		if(data.length > 0) {

			const x = setScale(d3.extent(data, d => d.timestamp), 0, width);
			const y = setScale([d3.min(data, d => d.value),
									d3.max(data, d => d.value)], 
									height, 0);
			
			const svg = setCanvas(margin, data[0].isSingleLine);
			
			setXAxis(svg, x, 0, height);
			setYAxis(svg, y, 0, 0);
			
			const line = generateLine(x, y);
			
			svg.append("path")
				.datum(data)
				.attr("fill", "none")
				.attr("stroke", "steelblue")
				.attr("d", line);

				drawTitle(svg, title, margin.top);
			}
	}

	const drawMultiLine = (data) => {
		// MULTI LINE
		// for easier management and plotting, organize data in the following format:
		/* { **** THIS IS A SAMPLE OBJ ****
				id: "value1",
				values: {timestamp: 10, value: 13}
		} */
		if(data.length > 0) {

			const valueLines = Object.keys(data[0]).slice(2).map(
				(id) => {
					return {
						id: id,
						values: data.map(d => {
							return {timestamp: d.timestamp, value: d[id]}})
					}
				}
			);

			const x = setScale(d3.extent(data, d => d.timestamp), 0, width);
			const y = setScale([d3.min(data, d => d.value1), 
									d3.max(data, d => d.value1)], 
									height, 0);

			const svg = setCanvas(margin, data[0].isSingleLine);

			setXAxis(svg, x, 0, height);
			setYAxis(svg, y, 0, 0);

			const line = generateLine(x, y);

			svg.selectAll("path.line")
			.data(valueLines)
			.join("path")
				.attr("fill", "none")
				.style("stroke", d => d.id === 'value1' ? 'blue' : d.id == 'value2' ? 'green' : 'red')
				.attr("d", d => line(d.values));

			drawTitle(svg, title, margin.top);
		}
	}
  
  return (
    <div>
      <div id='container'/>
    </div>
  )
}

export default Chart;