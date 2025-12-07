//给你两个单链表的头节点 headA 和 headB ，请你找出并返回两个单链表相交的起始节点。
// 如果两个链表不存在相交节点，返回 null 。

var getIntersectionNode = function(headA,headB){
    if(!headA || !headB) return null //都为空
    let pA=headA
    let pB=headB

    // 如果 pA 现在不是空，就正常往下走：pA = pA.next
    // 如果 pA 已经走到链表末尾（即 pA == null），那就跳到另一条链表的开头：pA = headB
    while(pA!==pB){
        pA=pA?pA.next:headB
        pB=pB?pB.next:headA
    }
    return pA
}