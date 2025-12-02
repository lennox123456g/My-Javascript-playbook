//collation class of the Intl class

//here becaue of difference in alphatbets ,etc
//in different languages 
//to display strings to  i anatural way to them , sort() alone is not enough 
//we pass the compare() method of that object  to sort  ,the compare methods's role is to perform case 
//case sensitive comparisaon or onl comparisons that consider the base letter  and consider accents and other diacritisa 


//it aso takes two arguments ,the language one which is  must and the second optional one for the object used to specify the kind of comparisaon to be done 

//usage
// This property specifies how the collator object is to be used. The
// default value is "sort", but you can also specify "search".
// The idea is that, when sorting strings, you typically want a collator
// that differentiates as many strings as possible to produce a reliable
// ordering. But when comparing two strings, some locales may want
// a less strict comparison that ignores accents, for example.


//sensitivity
// This property specifies whether the collator is sensitive to letter
// case and accents when comparing strings. The value "base"
// causes comparisons that ignore case and accents, considering only
// the base letter for each character. (Note, however, that some
// languages consider certain accented characters to be distinct base
// letters.) "accent" considers accents in comparisons but ignores
// case. "case" considers case and ignores accents. And
// "variant" performs strict comparisons that consider both case
// and accents. The default value for this property is "variant"
// when usage is "sort". If usage is "search", then the
// default sensitivity depends on the locale.

//ignorePunctuation
// Set this property to true to ignore spaces and punctuation when
// comparing strings. With this property set to true, the strings “any
// one” and “anyone”, for example, will be considered equal.

//caseFirst
//This property specifies which letter case should come first. If you
// specify "upper", then “A” will sort before “a”. And if you
// specify "lower", then “a” will sort before “A”. In either case,
// note that the upper- and lowercase variants of the same letter will
// be next to one another in sort order, which is different than Unicode
// lexicographic ordering (the default behavior of the Array sort()
// method) in which all ASCII uppercase letters come before all
// ASCII lowercase letters. The default for this property is locale
// dependent, and implementations may ignore this property and not
// allow you to override the case sort order.

//THE LOGI BEHIND 
// Once you have created an Intl.Collator object for the desired locale and
// options, you can use its compare() method to compare two strings.
// This method returns a number. If the returned value is less than zero,
// then the first string comes before the second string. If it is greater than
// zero, then the first string comes after the second string. And if
// compare() returns zero, then the two strings are equal as far as this
// collator is concerned


// This compare() method that takes two strings and returns a number
// less than, equal to, or greater than zero is exactly what the Array
// sort() method expects for its optional argument. Also, Intl.Collator
// automatically binds the compare() method to its instance, so you
// can pass it directly to sort() without having to write a wrapper
// function and invoke it through the collator object. Here are some
// examples


//A basic comparator for sorting in the users locale 
//Never sort human-readable strings without passing something like this 
const collator = new Intl.Collator().compare;
["a", "z" ,"A","Z"].sort(collator)   // => ["a", "A", "z", "Z"]

//Filenames always include numbers ,so we shoud always sort them specially 
const FilenameOrder = new Intl.Collator(undefined, {
    sensitivity: "base",
    ignorePunctuation:true
}).compare;
let strings = ["food", "foo", "Foo Bar"];
strings.findIndex(s => fuzzyMatcher(s, "foobar") === 0)  //2


//Some locales have more than one possible collation order. In Germany,
// for example, phone books use a slightly more phonetic sort order than
// dictionaries do. In Spain, before 1994, “ch” and “ll” were treated as
// separate letters, so that country now has a modern sort order and a
// traditional sort order. And in China, collation order can be based on
// character encodings, the base radical and strokes of each character, or
// on the Pinyin romanization of characters. These collation variants
// cannot be selected through the Intl.Collator options argument, but they
// can be selected by adding -u-co- to the locale string and adding the
// name of the desired variant. Use "de-DE-u-co-phonebk" for
// phone book ordering in Germany, for example, and "zh-TW-u-co
//pinyin" for Pinyin ordering in Taiwan

// Before 1994, CH and LL were treated as separate letters in Spain
const modernSpanish = Intl.Collator("es-ES").compare;
const traditionalSpanish = Intl.Collator("es-ES-u-cotrad").compare;
let palabras = ["luz", "llama", "como", "chico"]; palabras.sort(modernSpanish)      // => ["chico", "como", "llama", "luz"]
palabras.sort(traditionalSpanish) // => ["como", "chico", "luz", "llama"]