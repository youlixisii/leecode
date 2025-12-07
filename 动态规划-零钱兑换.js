var coinChange = function(coins, amount) {
    // dp[i] 表示凑出金额 i 需要的最少硬币数
    // 初始化为 Infinity，代表暂时“无法凑出”
    const dp=new Array(amount+1).fill(Infinity)

    // 凑出金额 0 不需要任何硬币
    dp[0]=0

    // 从 1 元开始，一直到目标金额 amount
    for(let i=1;i<=amount;i++){
        for(let coin of coins){
            //如果coin的金额小于=当前金额i，这样才能用这个硬币
            //状态转移方程
            if(i-coin>=0){
                dp[i]=Math.min(dp[i],dp[i-coin]+1)
            }
        }
    }
    //如果仍是Infinity，说明无法凑出金额，返回-1
    return dp[amount]===Infinity?-1:dp[amount]
};