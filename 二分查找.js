// 给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target  ，
// 写一个函数搜索 nums 中的 target，如果 target 存在返回下标，否则返回 -1。
// 你必须编写一个具有 O(log n) 时间复杂度的算法。

function search(nums,target){
    let left=0;
    let right=nums.length-1

    //left大于right时表示没有
    while(left<=right){
        //floor表示向下取整，防止溢出
        let mid=left+Math.floor((right-left)/2)

        if(nums[mid]===target){
            return mid
        }
        //如果mid上的数字小于target
        else if(nums[mid]<target){
            left=mid+1; //目标在右半部分
        }else {
            right=mid-1 //否则在左半部分
        }
        
    }
    return -1 //没找到
}