// 给你一个整数数组 nums 和一个整数 k ，请你统计并返回 该数组中和为 k 的子数组的个数
// 子数组是数组中元素的连续非空序列。

function subarraySum(nums, k) {
    // 记录子数组个数
    let count = 0;
    // 前缀和
    let currSum = 0;
    // 哈希表记录前缀和出现次数，初始有 0 前缀和出现 1 次
    let prefixSums = {0: 1};

    // 遍历数组
    for (let i = 0; i < nums.length; i++) {
        // 累加当前元素得到前缀和
        currSum += nums[i];

        // 检查 (currSum - k) 是否存在于哈希表中
        // 如果存在，说明有多少个子数组和为 k
        if (prefixSums[currSum - k] !== undefined) {
            count += prefixSums[currSum - k];
        }

        // 更新当前前缀和在哈希表中的出现次数
        if (prefixSums[currSum] === undefined) {
            prefixSums[currSum] = 1;
        } else {
            prefixSums[currSum]++;
        }
    }

    // 返回统计结果
    return count;
}

//map解法
function subarraySum1(nums,k){
    const mp=new Map() //哈希表
    mp.set(0,1)
    let count=0
    let pre=0 //前缀和

    for(let num of nums){
        pre+=num //累加前缀和
        //如果哈希表里面有pre-k对应的次数，则加在count里
        if(mp.has(pre-k)){
            count+=mp.get(pre-k)
        }

        //更新当前前缀和出现次数
        if(mp.has(pre)){  //如果出现过，则+1
            mp.set(pre,mp.get(pre)+1)
        }else{  //没出现过则新建
            mp.set(pre,1)
        }
    }
    return count
}