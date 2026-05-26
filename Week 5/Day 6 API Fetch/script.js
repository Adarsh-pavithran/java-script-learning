const usercontainer = document.getElementById('user')

fetch('https://jsonplaceholder.typicode.com/users')
.then((res)=> res.json())
.then((data)=>{
   data.forEach((user)=>{
        const useritems = document.createElement('div')
        useritems.innerHTML =
        `<p>user name : ${user.name}</p>
        <p>user email : ${user.email}</p>
          <hr>
        `
        
      usercontainer.appendChild(useritems)

    })
})
.catch((err)=>{
    console.log(err)
})



