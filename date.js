function handleClock(){
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getMilliseconds();


    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes
    seconds = seconds< 10 ? '0' + seconds : seconds

    let time = `${hours}:${minutes}:${seconds}`;

    document.getElementById('clock').innerHTML = time;
}
setInterval(
     handleClock
, 1000);

handleClock();
   
