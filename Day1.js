// let rotations = document.querySelector('pre').innerText.split('\n')

// const generateArr = (start, end) => {
//     let arr = []
//     for(i = start; i < end; i++){
//         arr.push(i)
//     }
//     return arr
// }

// const translate = (rotation) => {
        
//         rotation = rotation.replace('L', '-')
    
//         rotation = rotation.replace('R', '+')
    
//     return Number(rotation)
// };
// // 999 = 9*100 + 999%100
// // 9  = (999 - 999%100 = 999 - 99)/ 100

// // 9 = 900 /100
// const rotate = (itrs, init) => {
//     let result = 0;
//     let zerosPerItr = 0;
//     for(let i = 0; i < itrs.length; i++){
//         let count = ((translate(itrs[i]) - init) - ((translate(itrs[i]) - init)%100))/100
//         count = Math.sqrt(count*count)
//         result+=count
//         init = ((translate(itrs[i]) % 100) + init) %100
        
//         if(init == 0){
//              result ++
//         }
//     }
//     return result
// };


// // let arr = generateArr(0, 100);

// console.log(rotate(rotations, 50))

let rotations = document.querySelector('pre').innerText.split('\n');

const solvePartTwo = (itrs) => {
    // Helper to convert instructions (e.g., "L68" -> -68, "R48" -> 48)
    const translate = (str) => {
        if (!str.trim()) return 0;
        // L is negative (left), R is positive (right)
        let num = str.replace('L', '-').replace('R', '+');
        return Number(num);
    };

    let totalZeros = 0;
    let virtualPos = 50; // We start at 50

    for (let i = 0; i < itrs.length; i++) {
        if (!itrs[i].trim()) continue;

        let move = translate(itrs[i]);
        let start = virtualPos;
        let end = virtualPos + move;

        if (move > 0) {
            // Moving Right (Positive direction)
            // Logic: How many 100s boundaries did we cross or land on?
            // Formula: floor(end/100) - floor(start/100)
            let count = Math.floor(end / 100) - Math.floor(start / 100);
            totalZeros += count;
        } else if (move < 0) {
            // Moving Left (Negative direction)
            // Logic: Same as above but using Ceil for negative boundaries
            // Formula: ceil(start/100) - ceil(end/100)
            let count = Math.ceil(start / 100) - Math.ceil(end / 100);
            totalZeros += count;
        }

        // Update position for the next step
        virtualPos = end;
    }

    return totalZeros;
};

console.log("The password is:", solvePartTwo(rotations));
