// 给定一个异步函数数组 functions，返回一个新的 promise 对象 promise。数组中的每个函数都不接受参数并返回一个 promise。所有的 promise 都应该并行执行。
// promise resolve 条件：

// 当所有从 functions 返回的 promise 都成功的并行解析时。promise 的解析值应该是一个按照它们在 functions 中的顺序排列的 promise 的解析值数组。promise 应该在数组中的所有异步函数并行执行完成时解析。
// promise reject 条件:
// 当任何从 functions 返回的 promise 被拒绝时。promise 也会被拒绝，并返回第一个拒绝的原因。
// 请在不使用内置的 Promise.all 函数的情况下解决。

var promiseAll = function(functions) {
    return new Promise((resolve,reject)=>{
        //保存每个promise的解析值
        const results = new Array(functions.length)
        //统计成功解析的promise个数
        let resolvedCount=0

        //forEach的两个参数，每次便利的元素和当前元素的索引
        functions.forEach((fn,index)=>{
            //调用每个函数，得到对应的 Promise（注意：立即执行）
            //注意这里fn后面要加括号才行，执行之后才是promise，题目说的是函数数组不是promise数组，所以需要执行
            fn().then(value=>{
                
                // 将该 Promise 的解析值存储在结果数组中，按原数组索引保证顺序
                results[index]=value 
                resolvedCount++

                // 当所有 Promise 都成功解析后，resolve 返回结果数组
                if(resolvedCount===functions.length){
                    resolve(results)
                }
            }).catch(err=>{reject(err)})
        })
    })
};