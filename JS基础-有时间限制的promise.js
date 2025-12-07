// 请你编写一个函数，它接受一个【异步函数fn】和一个以毫秒为单位的时 t。它应根据限时函数返回一个有 限时 效果的函数。函数 fn 接受提供给 限时 函数的参数。
// 限时 函数应遵循以下规则：
// 如果 fn 在 t 毫秒的时间限制内完成，限时 函数应返回结果
// 如果 fn 的执行超过时间限制，限时 函数应拒绝并返回字符串 "Time Limit Exceeded" 

var timeLimit=function (fn,t){
    return async function(...args) {
        //超时promise，t毫秒后reject
        //我们根本不会用到 resolve，所以用 _ 占位，表示这个参数存在但不会使用
        const timeoutPromise=new Promise((_,reject)=>{
            setTimeout(()=>{
                reject("Time Limit Exceeded")
            },t)
        })

        //try和catch可以不加
        try{
            //超时控制常见写法，用race，谁先完成就返回谁
            //拿结果时写await
            return await Promise.race([fn(...args),timeoutPromise])
        }catch(err){
            throw err
            //throw 值 会被 自动转换成 rejected 的 Promise。
        }
    }
}

//手动控制promise
var timeLimit1=function (fn,t){
    return async function(...args){
        return new Promise((resolve,reject)=>{
            setTimeout(() => {
                reject("Time Limit Exceeded")
            }, t);
            fn(...args).then(resolve).catch(reject)
        })
    }
}
