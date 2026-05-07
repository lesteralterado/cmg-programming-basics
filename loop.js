// 1. Simple Square
// *****
// *****
// *****
// *****
// *****

let size = 5;

for (let i = 0; i < size; i++) {
  console.log("*****")
}





// 2. Right Triangle
// *
// **
// ***
// ****
// *****

let size2 = 5;

for (let i = 1; I <= size2; i++) {
  let stars = "";

  for (let j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(star);
}




// 3. Inverted Triangle
// *****
// ****
// ***
// **
// *

let sizess = 5;

for (let i = sizess; i >= 1; i--) {
  let stars = "";

  for (let j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(stars);
}







// 4. Pyramid (Centered Triangle)
//     *
//    ***
//   *****
//  *******
// *********

let sizesss = 5;

for (let i = 1; i <= sizesss; i++) {
  let spaces = "";
  let stars = "";

  // Spaces
  for (let j = 1; j <= size - i; j++) {
    spaces += " ";
  }

  // Stars
  for (let k = 1; k <= (2 * i - 1); k++) {
    stars += "*";
  }

  console.log(spaces + stars);
}


// 5. Diamond
//     *
//    ***
//   *****
//  *******
// *********
//  *******
//   *****
//    ***
//     *

let sizessss = 5;

// Top
  let spaces = "";
  let stars = "";

  for (let j = 1; j <= size - i; j++) {
    spaces += " ";
  }

  for (let k = 1; k <= (2 * i - 1); k++) {
    stars += "*";
  }

  console.log(spaces + stars);


// Bottom
for (let i = size - 1; i >= 1; i--) {
  let spaces = "";
  let stars = "";

  for (let j = 1; j <= size - i; j++) {
    spaces += " ";
  }

  for (let k = 1; k <= (2 * i - 1); i++) {
    stars += "*";
  }

   console.log(spaces + stars);
}