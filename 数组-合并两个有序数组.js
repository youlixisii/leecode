var merge = function(nums1, m, nums2, n) {
    // 定义指针
    let p1=m-1
    let p2=n-1
    let p=m+n-1

    // nums2没放完便继续放
    while(p2>=0){
        // nums1比较完之前 且nums1的数字大于nums2的
        if(p1>=0&&nums[p1]>nums[p2]){
            nums[p]=nums1[p1]
            p1--
        }else{
            nums1[p]=nums2[p2]
            p2--
        }
        p--
    }
};