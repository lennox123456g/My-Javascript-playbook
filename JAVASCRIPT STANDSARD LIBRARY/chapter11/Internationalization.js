//there are three classes in the Internationalization API 
//Intl.NumberFormat
//Intl.DateTimeFormat
//Intl.Collator

//these allow us to format numbers ,including monetary amounts and percentages 

//hey are not part os the standard library btu  are well supported by web browsers 

//to use them in node, one needs to download  a separate data package or use custom build for node 
//this because prebuilt node  binaries do jot ship with the localization data required  to make them work with locales rather than english 


//Trnslating to otehr peoples language ,i should check out another book 



//1 Formatting Numbers
// Users around the world expect numbers to be formatted in different
// ways. Decimal points can be periods or commas. Thousands separators
// can be commas or periods, and they aren’t used every three digits in all
// places. Some currencies are divided into hundredths, some into
// thousandths, and some have no subdivisions. Finally, although the so
//called “Arabic numerals” 0 through 9 are used in many languages, this
// is not universal, and users in some countries will expect to see numbers
// written using the digits from their own scripts.

//Intl.NumberFormat class has the format() method that accounts for all this  number formatting
//the constructor takes 2 arguments 
//first the local language 
//2 object that specifies detials of how the number should be formatted 
//the second argument  i.e an ibje t could specify  any of thse properties 

//1.style 
//Specifies the kind of number formatting that is required. The
// default is "decimal". Specify "percent" to format a number
// as a percentage or specify "currency" to specify a number as an
// amount of money.

//if style is , Currency
//If style is "currency", then this property is required to specify
// the three-letter ISO currency code (such as "USD" for US dollars
// or "GBP" for British pounds) of the desired currency.

// currencyDisplay
// If style is "currency", then this property specifies how the
// currency is displayed. The default value "symbol" uses a
// currency symbol if the currency has one. The value "code" uses
// the three-letter ISO code, and the value "name" spells out the
// name of the currency in long form.


//useGrouping
// Set this property to false if you do not want numbers to have
// thousands separators (or their locale-appropriate equivalents).

//minimumIntegerDigits
// The minimum number of digits to use to display the integer part of
// the number. If the number has fewer digits than this, it will be
// padded on the left with zeros. The default value is 1, but you can
// use values as high as 21

// minimumFractionDigits, maximumFractionDigits
// These two properties control the formatting of the fractional part of
// the number. If a number has fewer fractional digits than the
// minimum, it will be padded with zeros on the right. If it has more
// than the maximum, then the fractional part will be rounded. Legal
// values for both properties are between 0 and 20. The default
// minimum is 0 and the default maximum is 3, except when
// formatting monetary amounts, when the length of the fractional
// part varies depending on the specified currency.

// minimumSignificantDigits,
// maximumSignificantDigits
//These properties control the number of significant digits used when
// formatting a number, making them suitable when formatting
// scientific data, for example. If specified, these properties override
// the integer and fractional digit properties listed previously. Legal
// values are between 1 and 21.

//Exmaple 
let euros = Intl.NumberFormat("es", {style:"currency", currency:"EUR"});
//now using the format method()
euros.format(10)  //// => "10,00 €": ten euros, Spanish formatting

let pounds = Intl.NumberFormat("en", {style: "currency", currency: "GBP"});
pounds.format(1000) // => "£1,000.00": One thousand pounds, English formatting


// A useful feature of Intl.NumberFormat (and the other Intl classes
// as well) is that its format() method is bound to the NumberFormat
// object to which it belongs. So instead of defining a variable that refers
// to the formatting object and then invoking the format() method on
// that, you can just assign the format() method to a variable and use it
// as if it were a standalone function, as in this example:
 let data = [0.05, .75, 1];
 let formatData = Intl.NumberFormat(undefined, {
 style: "percent",
 minimumFractionDigits: 1,
 maximumFractionDigits: 1
 }).format;
data.map(formatData)   // => ["5.0%", "75.0%", "100.0%"]: in en-US locale


//Some languages, such as Arabic, use their own script for decimal digits:
 let arabic = Intl.NumberFormat("ar", {useGrouping: 
false}).format;
 arabic(1234567890)   // => "١٢٣٤٥٦٧٨٩٠"

// Other languages, such as Hindi, use a script that has its own set of
// digits, but tend to use the ASCII digits 0–9 by default. If you want to
// override the default script used for digits, add -u-nu- to the locale
// and follow it with an abbreviated script name. You can format numbers
// with Indian-style grouping and Devanagari digits like this, for example:
 let hindi = Intl.NumberFormat("hi-IN-u-nu-deva").format;
 hindi(1234567890)    
// => "१,२३,४५,६७,८९०"-u- in a locale specifies that what comes next is a Unicode extension.

// nu is the extension name for the numbering system, and deva is short
// for Devanagari. The Intl API standard defines names for a number of
// other numbering systems, mostly for the Indic languages of South and
// Southeast Asia


//Formatting Dates and Times 
//we use the Intl.DateTimeFormat() class
//its constructor also takes the locale or an array of locales  ad then an object fof foramtting options 
//to use the DateTime instane,we call  the format() method 


//they also use toLocaleDateString and toLocaeTimeString 
//some times it can show what ypu asked for ,ypou might what to ommit the minutes but it might show thme instead 
//thsnis because ypou might ask but the formatter looks for the locale-appropriate f0rmat  that most closely matches 
//what you have asked for 


//year
//Use "numeric" for a full, four-digit year or "2-digit" for a
// two-digit abbreviation.

//month  we use long,short and narrow heree
// Use "numeric" for a possibly short number like “1”, or "2
//digit" for a numeric representation that always has two digits,
// like “01”. Use "long" for a full name like “January”, "short"
// for an abbreviated name like “Jan”, and "narrow" for a highly
// abbreviated name like “J” that is not guaranteed to be unique

//weekday
// Use "long" for a full name like “Monday”, "short" for an
// abbreviated name like “Mon”, and "narrow" for a highly
// abbreviated name like “M” that is not guaranteed to be unique.

// era
// This property specifies whether a date should be formatted with an
// era, such as CE or BCE. This may be useful if you are formatting
// dates from very long ago or if you are using a Japanese calendar.
// Legal values are "long", "short", and "narrow".

// hour, minute, second
// These properties specify how you would like time displayed. Use
// "numeric" for a one- or two-digit field or "2-digit" to force
// single-digit numbers to be padded on the left with a 0.

// timeZone
// This property specifies the desired time zone for which the date
// should be formatted. If omitted, the local time zone is used.
// Implementations always recognize “UTC” and may also recognize
// Internet Assigned Numbers Authority (IANA) time zone names,
//such as “America/Los_Angeles”

// timeZoneName
// This property specifies how the time zone should be displayed in a
// formatted date or time. Use "long" for a fully spelled-out time
// zone name and "short" for an abbreviated or numeric time zone

//hour12
// This boolean property specifies whether or not to use 12-hour time.
// The default is locale dependent, but you can override it with this
// property


//hourCycle
// This property allows you to specify whether midnight is written as
// 0 hours, 12 hours, or 24 hours. The default is locale dependent, but
// you can override the default with this property. Note that hour12
// takes precedence over this property. Use the value "h11" to
// specify that midnight is 0 and the hour before midnight is 11pm.
// Use "h12" to specify that midnight is 12. Use "h23" to specify
// that midnight is 0 and the hour before midnight is 23. And use
// "h24" to specify that midnight is 24.


let d = new Date("2020-01-02T13:14:15Z");  //January  2nd 2020, 13:45 UTC

//with no option s,we get the basic numeric format
Intl.DateTimeFormat("en-US").format(d)  // => "1/2/2020"
Intl.DateTimeFormat("fr-FR").format(d) // => "02/01/2020"

//spelled out week day and month 
let opts = {weekday:"long", month:"long", year:"numeric", day:"numeric"};
Intl.DateTimeFormat("en-US", opts).format(d) // => "Thursday, January 2, 2020"
Intl.DateTimeFormat("es-ES", opts).format(d) // => "jueves, 2 de enero de 2020"

// The time in New York, for a French-speaking Canadian
opts = { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" };
Intl.DateTimeFormat("fr-CA", opts).format(d) // => "8 h 14"


//we can various clandars except the christian calendar 
// Intl.DateTimeFormat can display dates using calendars other than the
// default Julian calendar based on the Christian era. Although some
// locales may use a non-Christian calendar by default, you can always
// explicitly specify the calendar to use by adding -u-ca- to the locale
// and following that with the name of the calendar. Possible calendar
// names include “buddhist”, “chinese”, “coptic”, “ethiopic”, “gregory”,
// “hebrew”, “indian”, “islamic”, “iso8601”, “japanese”, and “persian”.
// Continuing the preceding example, we can determine the year in
// various non-Christian calendars


let optis = { year: "numeric", era: "short" };
Intl.DateTimeFormat("en", optis).format(d)                // => "2020 AD"
Intl.DateTimeFormat("en-u-ca-iso8601", optis).format(d)   // => "2020 AD"
Intl.DateTimeFormat("en-u-ca-hebrew", optis).format(d)    // => "5780 AM"
Intl.DateTimeFormat("en-u-ca-buddhist", optis).format(d)  // => "2563 BE"
Intl.DateTimeFormat("en-u-ca-islamic", optis).format(d)   // => "1441 AH"
Intl.DateTimeFormat("en-u-ca-persian", optis).format(d)   // => "1398 AP"
Intl.DateTimeFormat("en-u-ca-indian", optis).format(d)    // => "1941 Saka"
Intl.DateTimeFormat("en-u-ca-chinese", optis).format(d)   // => "36 78"
Intl.DateTimeFormat("en-u-ca-japanese", optis).format(d)  // => "2 Reiwa"

