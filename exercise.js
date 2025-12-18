function twoSum(nums, target){
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            complemento = target - nums[i] 
            if (nums[j] === complemento) {
                console.log([i, j])
            }  
        }
    }
}

var ret = twoSum([2, 7, 11, 15], 9)