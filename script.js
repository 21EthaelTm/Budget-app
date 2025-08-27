
function add(){

    const increament = document.getElementById('head');
    if(increament.innerHTML <5 )
    {
        ++increament.innerHTML;
    }
    else{
        document.getElementById('upgrade').innerHTML = "LIMIT! BUY \n PRO FOR > 5 ";
        document.getElementById('upgrade').style.padding="0 20px 0 20%";
        //document.getElementsByClassName('container').style.background="rgb(154,254,0)"
    }
}
function reset(){
    document.getElementById("head").innerHTML= "0";
    document.getElementById('upgrade').innerHTML = "FANCY\n COUNTER";
        document.getElementById('upgrade').style.padding="0 20px 0 20%";
}
function sub(){
const subb = document.getElementById('head');
if(subb.innerHTML>0 && subb.innerHTML<= 5){
    --subb.innerHTML;
    document.getElementById('upgrade').innerHTML = "FANCY\n COUNTER";
        document.getElementById('upgrade').style.padding="0 20px 0 20%";
}

}
function keyboard(){
    const increament = document.getElementById('head');
    if(increament.innerHTML <5 )
    {
        ++increament.innerHTML;
    }
    else{
        document.getElementById('upgrade').innerHTML = "LIMIT! BUY \n PRO FOR > 5 ";
        document.getElementById('upgrade').style.padding="0 20px 0 20%";
        //document.getElementsByClassName('container').style.background="rgb(154,254,0)"
    }
}
