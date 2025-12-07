// 给你一个未排序的整数数组 nums ，请你找出其中没有出现的最小的正整数。
// 请你实现时间复杂度为 O(n) ,空间复杂度为O(1)的方法

var firstMissingPositive = function(nums) {
    const n=nums.length //提前声明也会缩短时间

    for(let i=0;i<n;i++){
        while(
            nums[i]>0&& //正整数
            nums[i]<=n&& 
            nums[i]!==nums[num[i]-1] //看[]里，i应该=num[i]-1
        )
        {
            //解构赋值会更耗时
            let temp=nums[i]
            nums[i]=nums[num[i]-1]
            nums[num[i]-1]=temp
        }
    }

    for(let i=0;i<n;i++){
        if(i+1!==nums[i]){ //注意判断条件不一样
            return i+1 //下标是正确的
        }
    }
    return n+1 // 如果数组所有正数都在正确位置，缺失的正整数就是 n+1
};