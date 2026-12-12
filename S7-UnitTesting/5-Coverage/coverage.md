function processNumbers(a, b) {
  let result = a + b; 
  if (result > 10) { 
    result = result * 2; return result;     // 1 Line, 2 statments
  } else {  
    // 2 Line, 1 statment
    result = (a * b) +                             
    (a - b);
  }
  return result; 
}