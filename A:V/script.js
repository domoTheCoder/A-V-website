/* 
  TODO 1:
  Use querySelector() to save your two buttons into variables.

  Required variables:
  button1 stores the first button element
  button2 stores the second button element
*/

let button1 = document.querySelector("#button-one");
let button2 = document.querySelector("#button-two")
//reuse this line of code for other elements getting stored
//code for task 1 here


/* 
  TODO 2:
  Use querySelector() to save your two video elements into variables.

  Required variable names:
  video1 stores the first video element
  video2 stores the second video element
*/
let video1 = document.querySelector("#video-one");
let video2 = document.querySelector("#video-two")

//code for task 2 here

/* 
  TODO 3:
  Use querySelector() to save your two audio elements into variables.

  Required variable names:
  audio1 stores the first audio element
  audio2 stores the second audio element
*/

let audio1 = document.querySelector("#audio-one");
let audio2 = document.querySelector("#audio-two");
//code for task 3 here

/* 
  TODO 4:
  Add a click event listener to button1.

  When button1 is clicked:
  - play video1
  - play audio1

  Hint:
  video1.play();
  audio1.play();
*/
button1.addEventListener("click", function(){
    console.log("button 1 clicked");
    if (video1) video1.play()
    if (audio1) audio1.play()
})
button2.addEventListener("click", function(){
    console.log("button 1 clicked");
    if (video2) video2.play()
    if (audio2) audio2.play()
})


/* 
  TODO 5:
  Add a click event listener to button2.

  When button2 is clicked:
  - play video2
  - play audio2
*/
//code for task 5 below, use the code above to start and change the variables

  console.log("Button 2 clicked");

  // TODO: Play video2 here.

  // TODO: Play audio2 here.


/* 
  OPTIONAL CHALLENGE 1: This code can be added to either  event handler above in tasks 4 & 5
  When Pair 1 plays, pause Pair 2.
  This makes your website work more like a real media player.

  Methods you may need:
  video2.pause();
  audio2.pause();
*/

/* 
  OPTIONAL CHALLENGE 2: THis code can also be added inside event handlers for tasks 4 & 5
  Reset a video or audio clip back to the beginning.

  Property you may need:
  video1.currentTime = 0;
  audio1.currentTime = 0;
*/

/* 
  OPTIONAL CHALLENGE 3:
  Make the current play button also pause the video and audio once its clicked after they are played. THis can be done by creating a variable like isplaying=false; then use a pattern like -> if(isPlaying){audio.pause();} inside of the event handler
  Then use querySelector() and addEventListener() to make them work.
*/

/* 
  SPICY CHALLENGE:
  Change this site so that there is only one video tag and one audio tag(comment out old code)
  The user can choose which video or audio source plays by using a button.

  You will need
  - another event handler
  - variables/list that store audio src or paths
  - button or dropdown menu to select source of audio or video
  

*/