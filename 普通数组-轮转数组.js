//给定一个整数数组 nums，将数组中的元素向右轮转 k 个位置，其中 k 是非负数。

var rotate=function(nums,k){
    let n=nums.length
    k=k%n

    function reverse(arr,start,end){
        while(start<end){
            //左右指针还没相遇时，不断交换
            //交换arr[start] 和 arr[end]
            //ES6 的数组解构赋值，作用就是同时交换两个变量
            [arr[start],arr[end]]=[arr[end],arr[start]]
            //向中间移动
            start++
            end--
        }
    }

    //开始翻转
    reverse(nums,0,n-1)
    reverse(nums,0,k-1)
    reverse(nums,k,n-1)
    return nums
}