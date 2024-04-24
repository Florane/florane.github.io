let timer = setInterval(() => 
{
	let time = new Date()
	timeString = "#";
	if(time.getHours() < 10)
	{timeString = timeString+"0"+time.getHours()}
	else
	{timeString = timeString+time.getHours()}
	if(time.getMinutes() < 10)
	{timeString = timeString+"0"+time.getMinutes()}
	else
	{timeString = timeString+time.getMinutes()}
	if(time.getSeconds() < 10)
	{timeString = timeString+"0"+time.getSeconds()}
	else
	{timeString = timeString+time.getSeconds()}
	document.body.style.backgroundColor = timeString
	document.getElementById("clock").textContent = timeString
}, 500);
