let arr =[1,2,3,5]

for (let i = 1; i <= arr.length; i++) {
    if(arr[i+1] !==arr[1]+ 1){
        missing =arr[i]+1
       break    
} 
}
console.log(missing);