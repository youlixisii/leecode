var numSquares = function(n) {
    const dp=new Array(n+1).fill(Infinity)
    //比如 n = 12，我们需要 dp[0]、dp[1] … dp[12]，所以长度是 13，也就是 n + 1。
    //填充 Infinity 相当于“初始值无穷大”，保证任何合法的选择都会比它小。
    dp[0]=0 // 凑成 0 需要 0 个平方数

    // 遍历所有数字 1~n
    //注意这个n不是length
    for(let i=1;i<=n;i++){
        for(let j=1;j*j<=i;j++){
            //j*j 才是平方数本身（1、4、9、16…）
            //条件 j*j <= i 的意思是：平方数不能大于 i
            dp[i]=Math.min(dp[i],dp[i-j*j]+1)
            //不同的 j 可能导致不同的结果，所以要不停比较
        }
    }
    return dp[n]
};