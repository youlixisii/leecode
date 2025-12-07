//以数组 intervals 表示若干个区间的集合，其中单个区间为 intervals[i] = [starti, endi] 。
// 请你合并所有重叠的区间，并返回 一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间 。

function marge(intervals){
    if(!intervals || intervals.length === 0) return []

    //后面是一个箭头函数，a[0] 和 b[0] 是两个区间的 起点
    //如果结果 < 0 → a 在 b 前
    //如果结果 > 0 → a的起始大于0，b 在 a 前
    //如果结果 = 0 → 顺序不变

    //传比较函数，例如(a, b) => a - b
    // 如果 compareFunction(a, b) < 0 → a 排在 b 前
    // 如果 compareFunction(a, b) > 0 → b 排在 a 前
    // 如果 compareFunction(a, b) === 0 → 保持原来的顺序
    intervals.sort((a,b)=>a[0]-b[0])

    const merged=[]

    //每个interval是一个区间[start,end]
    for(const interval of intervals){
        //当前区间是否与已合并区间重叠
        //merge为空或最后一个区间的end<当前区间的start，直接加进去
        if(!merged.length||merged[merged.length-1][1]<interval[0]){
            merged.push(interval)
        }
        else{
            //上一个元素的end取大值
            merged[merged.length-1][1]=Math.max(merged[merged.length-1][1],interval[1])
        }

    }
    return merged
}