//the Date class is the javascript API for working with Dates anD Times 
//we ceate a date objecrt using the Date constructor 
let now = new Date();  //the current time 

//i 1 argument is provided ,its interpreted  s milliseconds
 let epoch = new Date(0);  // Midnight, January 1st, 1970, GMT

//  If you specify two or more integer arguments, they are interpreted as
 //the year, month, day-of-month, hour, minute, second, and millisecond
 //in your local time zone, as in the following:
let century = new Date(2100,         // Year 2100
        0,            // January
        1,            // 1st
        2, 3, 4, 5);  // 02:03:04.005, local 
time

//the first month of the year is 0 but first day of the week is number 
//by default ,they are set to 0
//the Date() constructor always use the local time of the computer whater the time zone the loal computer is set to 



//to use UTC tmie(Universat Coordinated Time  aka GMT)
//use Date.UTC //takes arguments and interpretes them in UTC 
 // Midnight in England, January 1, 2100
 let century1 = new Date(Date.UTC(2100, 0, 1));
//console.log(century1)  will return local time 

//but when you explicitly convert to  it to string
//using //toUTCString() or toISOString()
//that is wehn the UTC Time shows 


//passing a string to the Date() constructor 
///It attempts  to pparse taht string as a date  and time format 

//It can parse dates in these formats 
//toString(),
// toUTCString(), and toISOString() methods:

let century2 = new Date("2100-01-01T00:00:00Z");  // An ISO format date

//set and get methods can be used to get or set the time attributes ad they can be either for the local time or te UTC time 
//getFullYear() or getUTCFullYear()
//setFullYear()   os setUTCFullYear()

//Example 
let = new Date();     //start with the current date 
d.setFullYear(d.getFullYear() + 1); //increment the year 

//SetHours() and SetUTCHours()  for hours but they also allow arguments for minutes,seconds and milliseconds 
//even setDate takes some arguments for setting  gours,minutes and seconds 


// Note that the methods for querying the day-of-month are getDate()
// and getUTCDate(). The more natural-sounding functions
// getDay() and getUTCDay() return the day-of-week (0 for Sunday
// through 6 for Saturday). The day-of-week is read-only, so there is not a
// corresponding setDay() method.



//TIMESTAMPS 
//the millisecond values are called timestamps 
//getTime() and SetTime() are used to ste  and get the time 

//adding 30 seconds 
d.setTime(d.getTime() + 30000)


//te static Date.now() method returns tehc urrent time as a timestam,p and can be used to check how much time our code takes too run 

let startTime = Date.now();
reticulateSplines(); //Do something Time consumig 
let endTime = Date.now();
console.log(`Spline reticulation took ${endTime - startTime}ms.`);


//Keeping track of dates 
//if one just doesnt want to measur date and time intervals but rather keep track of the ates and times ,
//rhen one is likely to show them to users of the code 


//This is a full list of the string formatting methods of the Date class:
//methods that can be used to change the dates to strinhgs 
 let d = new Date(2020, 0, 1, 17, 10, 30); // 5:10:30pm on New Year's Day 2020
 d.toString()  // => "Wed Jan 01 2020 17:10:30 GMT-0800 (Pacific Standard Time)"
 d.toUTCString()         // => "Thu, 02 Jan 2020 01:10:30 GMT"
 d.toLocaleDateString()  // => "1/1/2020": 'en-US' locale
 d.toLocaleTimeString()  // => "5:10:30 PM": 'en-US' locale
 d.toISOString()         // => "2020-01-02T01:10:30.000Z"


 toDateString()
// This method formats only the date portion of the Date and omits
// the time. It uses the local time zone and does not do locale
//appropriate formatting.
 toLocaleDateString()
// This method formats only the date. It uses the local time zone and a
// locale-appropriate date format.
 toTimeString()
// This method formats only the time and omits the date. It uses the
// local time zone but does not format the time in a locale-aware way.
 toLocaleTimeString()
// This method formats the time in a locale-aware way and uses the
// local time zone

 toString()
// This method uses the local time zone but does not format the date
// and time in a locale-aware way.
 toUTCString()
// This method uses the UTC time zone but does not format the date
// in a locale-aware way.
 toISOString()
// This method prints the date and time in the standard year-month
//day hours:minutes:seconds.ms format of the ISO-8601 standard.
// The letter “T” separates the date portion of the output from the time
// portion of the output. The time is expressed in UTC, and this is
// indicated with the letter “Z” as the last letter of the output.
 toLocaleString()
// This method uses the local time zone and a format that is
// appropriate for the user’s locale.