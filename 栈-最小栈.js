// 设计一个支持 push ，pop ，top 操作，并能在常数时间内检索到最小元素的栈。
// 实现 MinStack 类:
// MinStack() 初始化堆栈对象。
// void push(int val) 将元素val推入堆栈。
// void pop() 删除堆栈顶部的元素。
// int top() 获取堆栈顶部的元素。
// int getMin() 获取堆栈中的最小元素。

//构造函数，生成MinStack对象
var MinStack=function(){
    this.stack=[]  //主栈
    this.minStack=[]  //辅助栈，记录每一步的最小值
}

MinStack.prototype.push=function(val){
    this.stack.push(val)
    //如果辅助栈还空着，或者val比最顶部的元素还小，那么把val也放进辅助栈
    if(this.minStack.length===0||val <= this.minStack[this.minStack.length-1]){
        this.minStack.push(val)
    }
}

//删除顶端的数
MinStack.prototype.pop=function(){
    const val=this.stack.pop()
    //如果这个数正好是顶端最小值，那么也要拿出来
    if(val===this.minStack[this.minStack.length-1]){
        this.minStack.pop()
    }
}

//获取栈顶元素
MinStack.prototype.top=function(){
    return this.stack[this.stack.length-1]
}

//获取最小元素，即辅助栈的栈顶
MinStack.prototype.getMin=function(){
    return this.minStack[this.minStack.length-1]
}