const list1 = [1,2,4], list2 = [1,3,4];
// Output: [1,1,2,3,4,4]
// leetcode - https://leetcode.com/problems/merge-two-sorted-lists/description/

function mergeTwoSortedList(list1, list2) {
    const result = [];
    let i=0, j=0;
    while (i < list1.length && j < list2.length) {
        if (list1[i] < list2[j]) {
            result.push(list1[i])
            i++
        } else {
            result.push(list2[j]);
            j++
        }
    }
    while (i < list1.length) {
        result.push(list1[i])
        i++;
    }
    
    while (j < list2.length) {
        result.push(list2[i])
        j++
    }
    return result
}
console.log(mergeTwoSortedList(list1, list2))