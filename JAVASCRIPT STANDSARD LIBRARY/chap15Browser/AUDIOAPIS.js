//HTML has <AUDIO><VIDEO> tags for easily  embedding audio and video.
//hey have complex APIS and one can control with play() and pause() methods 
//one can set the volume and playbackRate prperties to control volume 
//and play back speed 
//And you can skip to a particular time within the
// media by setting the currentTime property

//Reserach more 
//Adding scripted Sound Effects to wbpages 


//USING THE AUDIO CONSTRUCTOR
//one maynot use the <Audio > tag 
//one can  as well use the document.createElement()
//play() method can be used to play the audio 

//Loaad the sound effect in advance so its ready for use 
let soundeffect = new Audio("soundeffect.mp3");

//play the sound effest whenever the user clicks the mouse button 
document.addEventListener("click", () => {
    soundeffect.cloneNode().play() //Load and play the sound 
})

// Note the use of cloneNode() here. If the user clicks the mouse
// rapidly, we want to be able to have multiple overlapping copies of the
// sound effect playing at the same time. To do that, we need multiple
// Audio elements. Because the Audio elements are not added to the
// document, they will be garbage collected when they are done playing


//wWEBAUDIO API
//more research about it online

