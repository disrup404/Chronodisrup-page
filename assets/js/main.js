(function(){
var n=document.getElementById("nav"),b=document.querySelector(".menu");
if(b)b.addEventListener("click",function(){b.setAttribute("aria-expanded",n.classList.toggle("open"))});
var t=document.getElementById("top");
if(t){addEventListener("scroll",function(){t.classList.toggle("show",scrollY>600)},{passive:true});t.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})})}
var q=document.getElementById("quote");
if(q){var T=[["Chronodisrup didn\u2019t just deliver a solution, they delivered confidence.","David M. Okafor","CEO, NovaTech Media","DO"],["Their security audit found what two vendors before them missed.","Amara Nwosu","CTO, Lagos Fintech Hub","AN"],["Reliable, fast and clear communication from the first call to launch.","Tunde Bello","Founder, Kora Studios","TB"],["Our uptime has not dipped since we moved to ChronoCloud.","Sarah Mensah","Director, Accra Learning Trust","SM"]],i=0,d=document.querySelectorAll("#dots i"),$=function(x){return document.getElementById(x)};
function show(k){i=(k+T.length)%T.length;var s=T[i];q.textContent=s[0];$("nm").textContent=s[1];$("rl").textContent=s[2];$("av").textContent=s[3];d.forEach(function(x,j){x.classList.toggle("on",j===i)})}
$("prev").onclick=function(){show(i-1)};$("next").onclick=function(){show(i+1)};d.forEach(function(x,j){x.onclick=function(){show(j)}})}
})();
