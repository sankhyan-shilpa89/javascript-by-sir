const fs=require("fs");
let data=`[
  {
    "album": "The White Stripes",
    " year": " 1999",
    " US_peak_chart_post": " -"
  },
  {
    "album": "De Stijl",
    " year": " 2000",
    " US_peak_chart_post": " -"
  },
  {
    "album": "White Blood Cells",
    " year": " 2001",
    " US_peak_chart_post": " 61"
  },
  {
    "album": "Elephant",
    " year": " 2003",
    " US_peak_chart_post": " 6"
  },
  {
    "album": "Get Behind Me Satan",
    " year": " 2005",
    " US_peak_chart_post": " 3"
  },
  {
    "album": "Icky Thump",
    " year": " 2007",
    " US_peak_chart_post": " 2"
  },
  {
    "album": "Under Great White Northern Lights",
    " year": " 2010",
    " US_peak_chart_post": " 11"
  },
  {
    "album": "Live in Mississippi",
    " year": " 2011",
    " US_peak_chart_post": " -"
  },
  {
    "album": "Live at the Gold Dollar",
    " year": " 2012",
    " US_peak_chart_post": " -"
  }
]
`
const jsonArray=JSON.parse(data);

for(let i=0;i<jsonArray.length;i++){
    const obj=jsonArray[i];
    const keys=Object.keys(obj);
    const newObj={};
 for(let j=0;j<keys.length;j++){
    let key=keys[j];
    newObj[key.trim()]=obj[key].trim();
 }
    jsonArray[i]=newObj;
}

let csv="";
let headers=Object.keys(jsonArray[0]);
csv+=headers.join(",")+"\n";

for(let i=0;i<jsonArray.length;i++){
    let row="";
    for(let k=0;k<headers.length;k++){
        row+=jsonArray[i][headers[k]];
        if(k<headers.length-1)row+=",";
    }
    csv+=row+"\n";
}

fs.writeFileSync("result.csv",csv,"utf-8");
console.log("csv file has created!");
