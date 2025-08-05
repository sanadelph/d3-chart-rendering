// this custom hook gets allData as a parameter and loops through each element
// storing it into its respective array based on whether it holds single series
// or multi series chart data

export const useSeparateData = (allData) => {
  const singleLineData = [];
  const multiLineData = [];

  allData.map(d => {

      const [timestamp, value] = d;
      
      if (value instanceof Array) {
        multiLineData.push({
          isSingleLine: false,
          timestamp,
          value1: value[0],
          value2: value[1],
          value3: value[2]
        });
      }
      else {
        singleLineData.push({
          isSingleLine: true,
          timestamp,
          value
        });
      } 
    })

  // return the array of organized data
  return [singleLineData, multiLineData];

}