let arr = [10, 20, 30, 40];

let avg = (arr) => {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    let ans = sum / arr.length;

    return ans;
}

console.log(avg(arr));