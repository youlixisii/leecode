// 给你一个整数数组 nums，返回 数组 answer ，其中 answer[i] 等于 nums 中除 nums[i] 之外其余各元素的乘积 。
// 题目数据 保证 数组 nums之中任意元素的全部前缀元素和后缀的乘积都在  32 位 整数范围内。
// 请 不要使用除法，且在 O(n) 时间复杂度内完成此题。

var productExceptSelf=function(nums){
    let n=nums.length
    let answer=new Array(n)

    //第一步：构建前缀积
    answer[0]=1
    for(let i=1;i<n;i++){
        answer[i]=answer[i-1]*nums[i-1]
    }

    //第二步：再乘上后缀积
    let suffix=1 //后缀积
    for(let i=n-1;i>=0;i--){
        //此时answer[i]的意思是前缀积
        answer[i]=answer[i]*suffix //answer[i]的除自身以外的积，此时answer已经包含前缀积了
        suffix*=nums[i] //累乘，乘当前遍历的数字
        //suffix相当于是下一个元素的后缀积
    }
    return answer
}