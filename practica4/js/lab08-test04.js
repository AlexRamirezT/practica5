
// convert comma-separated values into an array
const countries = csv.split(',');
console.log('countries:', countries);

// convert array into delimited string
const delimitedCountries = countries.join(' | ');
console.log('delimited countries:', delimitedCountries);

// check if these are arrays
console.log('csv es arreglo?', Array.isArray(csv));
console.log('countries es arreglo?', Array.isArray(countries));

//  sort a simple array
countries.sort();
console.log('ordenados asc:', countries);

// reverse the sort
countries.reverse();
console.log('ordenados desc:', countries);

// remove the first element
const firstCountry = countries.shift();
console.log('shift ->', firstCountry, countries);

// remove the last element
const lastCountry = countries.pop();
console.log('pop ->', lastCountry, countries);

// add new elements to the front of the array
countries.unshift('Mexico', 'Spain');
console.log('unshift ->', countries);

// search for element
console.log('includes Germany?', countries.includes('Germany'));

// search for element index
console.log('indexOf Germany:', countries.indexOf('Germany'));

// make a new array by extracting from another array
const extractedCountries = countries.splice(1, 3);
console.log('extract (splice) ->', extractedCountries);
console.log('countries after splice:', countries);

console.log('---------------------');

// there are other array methods which you will learn in Ch 10 */


// use a loop to output all cities whose continent=="NA"
for (const city of cities) {
  if (city.continent === 'NA') {
    console.log(`${city.city}, ${city.country}`);
  }
}

console.log('---------------------');

// use a loop to output gallery names whose country=="USA"
for (const gallery of galleries) {
  if (gallery.location.country === 'USA') {
    console.log(gallery.name);
  }
}

console.log('---------------------');

// convert JSON colorsAsString to js object
const colors = JSON.parse(colorsAsString);

// use a loop to output color name if luminance < 75
for (const color of colors) {
  if (color.luminance < 75) {
    console.log(color.name);
  }
}

console.log('---------------------');

// use two nested loops - outer: loop thru colors
for (const color of colors) {
  let rgbSum = 0;

  for (const value of color.rgb) {
    rgbSum += value;
  }

  console.log(`${color.name}: ${rgbSum}`);
}

console.log('---------------------');

/* use a loop output using document.write a unordered
   list of links to the galleries in the galleries array.
   Make the label of the link the name property, and the href
   the url property */

document.write('<ul>');
for (const gallery of galleries) {
  document.write(`<li><a href="${gallery.url}">${gallery.name}</a></li>`);
}
document.write('</ul>');
