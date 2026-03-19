// 1. length - uzunlik
let text = 'lorem'
console.log(text.length)
// 2. toUpperCase() / tolowerCase() - katta | kichik harf
console.log(text.toUpperCase());
console.log(text.tolowerCase());

// 3. trim(), trimStart(), trimEnd() -
console.log(text.trim());
console.log(text.trimStart());
console.log(text.trimEnd());
// 4. inclides() - boolean -
console.log(text.includes('123'));
// 5. startswith() / endswith()
console.log(text.startsWith('Lorem'));
console.log(text.endsWith('test'));

// 6. indexOf() / lastIndexOf()
console.log(text.indexOf('dolor'));
console.log(text.lastIndexOf('dolor'));

// 7. slice() / substring() - stringdan ma'lum qismini qirqib olish
console.log(text.slice(-5));
console.log(text.substring(-5));

// 8. replace() / replaceAll()
console.log(text.replace('dolar', 'text'));
console.log(text.replaceAll('dolar', 'text'));

// 9. split() -
console.log(text.split(''));

// 10. charAt() / at() - index bo'yicha harflarga ulanish
console.log(text.charAt(-1));
console.log(text.at(-1));

// 11. repeat() - stringni takrorlash
console.log('hi' .repeat(3));

// 12. concat() -
let text1 = 'Hello,'
let text2 = 'World'
console.log(text1.concat(text2))