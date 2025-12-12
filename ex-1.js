

// Start coding here
let isOver18 = true; 
let hasCriminalBlacklist = true;
let isAllow = isOver18 && !hasCriminalBlacklist
isOver18 = !isOver18;
hasCriminalBlacklist = !hasCriminalBlacklist;
isAllow = isOver18 && hasCriminalBlacklist;
let jame = isOver18 && hasCriminalBlacklist;
jame = jame && isAllow
console.log(jame);
