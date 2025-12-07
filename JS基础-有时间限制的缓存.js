// 编写一个类，它允许获取和设置键-值对，并且每个键都有一个 过期时间 。
// 该类有三个公共方法：
// set(key, value, duration) ：接收参数为整型键 key 、整型值 value 和以毫秒为单位的持续时间 duration 。一旦 duration 到期后，这个键就无法访问。如果相同的未过期键已经存在，该方法将返回 true ，否则返回 false 。如果该键已经存在，则它的值和持续时间都应该被覆盖。
// get(key) ：如果存在一个未过期的键，它应该返回这个键相关的值。否则返回 -1 。
// count() ：返回未过期键的总数。

//构造函数
var TimeLimitedCache = function() {
    this.cache=new Map()
};


TimeLimitedCache.prototype.set = function(key, value, duration) {
    const now=Date.now() 
    const expire=now+duration //过期的时间

    let existed=false  // 标记这个 key 是否已经存在并且未过期
    if(this.cache.has(key)){
        //解构赋值，重命名
        const {expire:oldExpire} = this.cache.get(key)  // 取出旧的过期时间
        if(oldExpire>now) existed=true 
    }
    
    // 覆盖（或新增）这个 key，对应的值和新的过期时间
    this.cache.set(key,{value,expire})
    return existed //返回布尔值
};

//根据key获取值
TimeLimitedCache.prototype.get = function(key) {
    const now=Date.now()
    if(!this.cache.has(key)) return -1

    //get出来的是值
    const {value,expire} =this.cache.get(key)
    if(expire>now) return value //没有过期
    else {
        this.cache.delete(key) //过期了顺便删掉
        return -1
    }
};

//未过期键的总数
TimeLimitedCache.prototype.count = function() {
    const now=Date.now()
    let cnt=0 
    //解构赋值，只取expire，别的不要
    for(const [key,{expire}] of this.cache){
        if(expire>now) cnt++ 
        else this.cache.delete(key) 
    }
    return cnt
};