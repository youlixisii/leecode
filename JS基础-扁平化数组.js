var flat = function(arr,n){
    function helper(array,depth){
        let result=[]
        for(let item of array){
            // item是数组且当前子数组的深度小于n，则进行扁平化操作
            if(Array.isArray(item) && depth<n){
                //往下一层走，递归
                result.push(...helper(item,depth+1))
            }else{
                result.push(item)
            }
        }
        return result
    }
    return helper(arr,0)
}