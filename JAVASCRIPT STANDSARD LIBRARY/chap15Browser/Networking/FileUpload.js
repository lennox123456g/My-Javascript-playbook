//Uploading file for the users compter can be accomplshed using the
//FormData object
//A common way to obtain a File object is to display an <input
// type="file"> element on your web page and listen for “change”
// events on that element. When a “change” event occurs, the files
//array of the input element should contain at least one File object. File
// objects are also available through the HTML drag-and-drop API. That
// API is not covered in this book, but you can get files from the
// dataTransfer.files array of the event object passed to an event
// listener for “drop” events.


1.//FORMDATA OBJECT
2.//HTML DRAG AND DROP API


// Remember also that File objects are a kind of Blob, and sometimes it
// can be useful to upload Blobs. Suppose you’ve written a web
// application that allows the user to create drawings in a <canvas>
// element. You can upload the user’s drawings as PNG files with code
// like the following:
 // The canvas.toBlob() function is callback-based.
 // This is a Promise-based wrapper for it.
async function getCanvasBlob(canvas) {
    return new Promise((resolve, reject) => {
    canvas.toBlob(resolve);
});
}
 // Here is how we upload a PNG file from a canvas
 async function uploadCanvasImage(canvas) {
    let pngblob = await getCanvasBlob(canvas);
    let formdata = new FormData();
    formdata.set("canvasimage", pngblob);
    let response = await fetch("/upload", { method: "POST", 
    body: formdata });
    let body = await response.json();
}

