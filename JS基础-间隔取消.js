// 现给定一个函数 fn，一个参数数组 args 和一个时间间隔 t，返回一个取消函数 cancelFn。
// 函数 fn 应立即使用参数 args 调用，然后每隔 t 毫秒调用一次，直到在 cancelTimeMs 毫秒时调用 cancelFn。


var cancellable = function(fn, args, t) {
    const start=Date.now()  //从现在开始计时

    const result=[] //结果数组

    //立即执行函数
    const execute=()=>{
        const time=Date.now()-start
        const returned=fn(...args)
        result.push({time,returned})  //记录调用情况
    }

    execute()

    //每隔t秒执行一次
    const timeId=setInterval(execute,t)

    const cancelFn=()=>{
        clearInterval(timeId)
    }

    return cancelFn
};