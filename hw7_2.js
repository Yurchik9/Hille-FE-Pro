    function average(arrayOfElems){
        const nums = arrayOfElems.filter(elem => typeof elem === "number" && !isNaN(elem))
        if (nums.length === 0){
            console.log("No number elems in array")
            return 0
        }
        return (nums.reduce((acc, num) => acc + num, 0))/nums.length

    }
    const array = [10, "hi", true, 5, null, 15, "25", undefined, -5, "100", "dsdsd2233"]
    console.log("Avarage: ",average(array))