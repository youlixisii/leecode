var wordBreak = function(s, wordDict) {
    // 1. 把 wordDict 转成 Set，提高查找效率（O(1)）
    const wordSet=new Set(wordDict)

    // 2. 定义 dp 数组，dp[i] 表示 s 的前 i 个字符能否被拼出，是布尔数组
    // 长度要比 s 多 1，因为要包含 dp[0]（空串的情况）
    const dp=new Array(s.length+1).fill(false)

    // 3. 初始状态：空字符串是可以“被拼出”的
    dp[0]=true

    // 4. 外层循环遍历每个位置 i，代表“前 i 个字符”
    for(let i=1;i<s.length;i++){
        // 5. 内层循环遍历每个可能的“切割点” j
        // 我们要检查 s[j...i-1] 这一段是否在字典里
        for(let j=0;j<i;j++){
            // 6. 如果前 j 个字符能被拼出（dp[j] == true）
            // 且 s[j...i-1] 这个子串在字典里
            if(dp[j]&&wordSet.has(s.slice(j,i))){
                dp[i]=true // 那么前 i 个字符也能被拼出
                break // 找到一种方案就够了，跳出循环

            }
        }
    }

    // 7. 返回 dp[s.length]
    // 如果是 true，说明整个 s 能被拼出
    return dp[s.length]


};