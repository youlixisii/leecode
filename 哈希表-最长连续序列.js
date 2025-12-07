// 给定一个未排序的整数数组 nums ，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。
// 请你设计并实现时间复杂度为 O(n) 的算法解决此问题。

var longestConsecutive = function(nums){
    if(nums.length===0) return 0

    let numSet=new Set(nums)
    let maxLen=0

    //注意这里是遍历集合！不是数组
    for(let num of numSet){
        //集合里没有num-1这个数据，说明是序列起点
        if(!numSet.has(num-1)){
            let currNum=num
            let currLen=1

            //查找有没有下一个数
            //注意这里条件是要看currNum，如果是num的话不会更新，一直循环超时
            while(numSet.has(currNum+1)){
                currNum+=1
                currLen+=1 //更新长度
            }
            maxLen=Math.max(maxLen,currLen)
        }
    }
    return maxLen
}