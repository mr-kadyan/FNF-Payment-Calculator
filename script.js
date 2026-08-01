function format(value){
    return "₹" + value.toLocaleString("en-IN");
}

function calculate(){

    let rent = Number(document.getElementById("rent").value);
    let people = Number(document.getElementById("people").value);
    let token = Number(document.getElementById("token").value);

    let documentation = (people * 500) + 500;

    let security = rent;

    let online;

    // Excel:
    // =IF(C3<=19000,C3+F5,20000)+(F3-C5)

    if(rent <= 19000){
        online = (rent + documentation) + (security - token);
    }
    else{
        online = 20000 + (security - token);
    }

    let cash;

    // Excel:
    // =IF(C3<=19000,0,(C3-20000)+F5)

    if(rent <= 19000){
        cash = 0;
    }
    else{
        cash = (rent - 20000) + documentation;
    }

    let brokerage = rent / 2;

    document.getElementById("online").innerHTML = format(online);
    document.getElementById("cash").innerHTML = format(cash);
    document.getElementById("brokerage").innerHTML = format(brokerage);
    document.getElementById("documentation").innerHTML = format(documentation);
    document.getElementById("security").innerHTML = format(security);

}
