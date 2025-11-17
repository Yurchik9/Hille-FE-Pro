function removeElement(array, item) {
    return array.filter(elem => elem !== item)

}

const arr = [1, 3, 4, 6, 2, 5, 7]
const newArray = removeElement(arr, 4)
console.log(newArray)