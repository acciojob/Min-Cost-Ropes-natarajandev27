function mincost(arr)
{ 
//write your code here
// return the min cost
let totalCost = 0;
let copiedArr = [...arr];

  for(let i=0; i<arr.length-1; i++) {
	copiedArr.sort((a,b) => a-b);
	let newRope = copiedArr[0] + copiedArr[1];	
	copiedArr.shift();
	copiedArr.shift();
	copiedArr.unshift(newRope);	
	totalCost += newRope;
  }
  return totalCost;
}

module.exports=mincost;
