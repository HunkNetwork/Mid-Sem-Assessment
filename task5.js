const mylist = ["red", "yellow", "green"]

for (i of mylist){
    if (i==="red"){
        console.log("stop")
    }
    else if(i=="yellow"){
        console.log("get ready")
    }
    else{
        console.log("go")
    }


    switch (i){
        case "red":
            console.log("stop")
            break;
        case "yellow":
            console.log("get ready");
            break;
        case "green":
            console.log("Go")
            break;
        default:
            break;
    }
}
