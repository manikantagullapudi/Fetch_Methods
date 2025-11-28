//Fetch Methods: GET,POST,PUT,PATCH,DELETE

GET:-
fetch("http://localhost:3000/data")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(data1 => console.log(data1))


//POST:-

fetch("http://localhost:3000/data", {
    "method": "POST",
    "heading": {
        "content-type": "application/json"
    },
    "body": JSON.stringify({
        "id": "2",
        "name": "Manikanta"
    })
})
    .then(res => {
        if (res.ok) {
            console.log(res.statusText)
        }
        else {
            console.log("something went wrong")
        }
    })
    .catch(data => console.log(data))

//DELETE:-

fetch("http://localhost:3000/data/2", {
    "method": "DELETE",
})
    .then(res => {
        if (res.ok) {
            console.log(res.statusText)
        }
        else {
            console.log("something went wrong")
        }
    })
    .catch(data => console.log(data))

//PUT

fetch("http://localhost:3000/data/2", {
    "method": "PUT",
    "heading": {
        "content-type": "application/json"
    },
    "body": JSON.stringify({
        "name": "veera"
    })
})
    .then(res => {
        if (res.ok) {
            console.log(res.statusText)
        }
        else {
            console.log("something went wrong")
        }
    })
    .catch(data => console.log(data))

//PATCH

fetch("http://localhost:3000/data/1", {
    "method": "PATCH",
    "heading": {
        "content-type": "application/json"
    },
    "body": JSON.stringify({
        "id": "1",
        "name": "SAI"
    })
})
    .then(res => {
        if (res.ok) {
            console.log(res.statusText)
        }
        else {
            console.log("something went wrong")
        }
    })
    .catch(data => console.log(data))

//DELETE ALL
let options = {
    "method": "GET"
}
fetch("http://localhost:3000/data", options)
    .then(res => res.json())
    .then(res => {
        for (i = 0; i < res.length; i++) {
            fetch(`http://localhost:3000/data/${res[i].id}`, { "method": "DELETE" })
                .then(data => {
                    if (data.ok) {
                        console.log(data.statusText)
                    }
                    else {
                        console.log("data not deleted")
                    }
                }).catch(res => console.log(res))
        }
    })

//POST ALL

let data=[
    {
        "id":"1",
        "name":"GM"
    },
    {
        "id":"2",
        "name":"DS"
    },
    {
        "id":"3",
        "name":"DSG"
    },
    {
        "id":"4",
        "name":"SG"
    }
]
let options={
    "method":"POST",
    "headers":{
        "content-type":"application/json"
    }
}
for(i=0;i<data.length;i++){
    let obj=data[i]

    options.body=JSON.stringify(obj)
    fetch("http://localhost:3000/data",options)
    .then(res=>{
        if(res.ok){
            console.log(res.statusText)
        }
        else{
            console.log("data not posted")
        }
    }).catch(data=>console.log(data))
}