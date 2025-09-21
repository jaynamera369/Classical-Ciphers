/* 
  Classical Cipher Playground JS
  This file implements:
  - Caesar Cipher
  - Monoalphabetic Cipher
  - Transposition Cipher
  With encryption & decryption
*/

// ====== Utility: Monoalphabetic Key Mapping (fixed for demonstration) ======
// We map A-Z to a scrambled alphabet (can be random too)
const monoKey = 'QWERTYUIOPASDFGHJKLZXCVBNM'; // substitution alphabet
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// ====== Caesar Cipher Function ======
function caesarCipher(text, shift, decrypt = false) {
  text = text.toUpperCase();
  let result = '';

  // If decrypting, reverse the shift
  if (decrypt) shift = (26 - shift) % 26;

  for (let char of text) {
    if (alphabet.includes(char)) {
      // Find shifted index
      let newIndex = (alphabet.indexOf(char) + shift) % 26;
      result += alphabet[newIndex];
    } else {
      // Keep non-alphabet characters unchanged
      result += char;
    }
  }
  return result;
}

// ====== Monoalphabetic Cipher Functions ======
function monoEncrypt(text) {
  text = text.toUpperCase();
  let result = '';
  for (let char of text) {
    if (alphabet.includes(char)) {
      result += monoKey[alphabet.indexOf(char)];
    } else {
      result += char;
    }
  }
  return result;
}

function monoDecrypt(text) {
  text = text.toUpperCase();
  let result = '';
  for (let char of text) {
    if (monoKey.includes(char)) {
      result += alphabet[monoKey.indexOf(char)];
    } else {
      result += char;
    }
  }
  return result;
}

// ====== Transposition Cipher Functions ======
// We implement simple columnar transposition
function transposeEncrypt(text, key) {
  text = text.replace(/\s+/g, '').toUpperCase();
  let numCols = parseInt(key);
  let result = '';

  for (let col = 0; col < numCols; col++) {
    for (let i = col; i < text.length; i += numCols) {
      result += text[i];
    }
  }
  return result;
}

function transposeDecrypt(text, key) {
  text = text.toUpperCase();
  let numCols = parseInt(key);
  let numRows = Math.ceil(text.length / numCols);
  let grid = new Array(numRows).fill('').map(() => new Array(numCols).fill(''));

  let index = 0;
  // Fill columns first
  for (let col = 0; col < numCols; col++) {
    for (let row = 0; row < numRows; row++) {
      if (index < text.length) {
        grid[row][col] = text[index++];
      }
    }
  }

  // Read row-wise
  let result = '';
  for (let row = 0; row < numRows; row++) {
    for (let col = 0; col < numCols; col++) {
      if (grid[row][col]) result += grid[row][col];
    }
  }
  return result;
}

// ====== Button Functions ======
function encryptText() {
  const inputText = document.getElementById('inputText').value;
  const cipherType = document.getElementById('cipherType').value;
  const keyInput = document.getElementById('keyInput').value;
  let output = '';

  if (cipherType === 'caesar') {
    const shift = parseInt(keyInput) || 0;
    output = caesarCipher(inputText, shift);
  } else if (cipherType === 'monoalphabetic') {
    output = monoEncrypt(inputText);
  } else if (cipherType === 'transposition') {
    output = transposeEncrypt(inputText, keyInput);
  }

  document.getElementById('outputText').value = output;
}

function decryptText() {
  const inputText = document.getElementById('inputText').value;
  const cipherType = document.getElementById('cipherType').value;
  const keyInput = document.getElementById('keyInput').value;
  let output = '';

  if (cipherType === 'caesar') {
    const shift = parseInt(keyInput) || 0;
    output = caesarCipher(inputText, shift, true);
  } else if (cipherType === 'monoalphabetic') {
    output = monoDecrypt(inputText);
  } else if (cipherType === 'transposition') {
    output = transposeDecrypt(inputText, keyInput);
  }

  document.getElementById('outputText').value = output;
}

function clearFields() {
  document.getElementById('inputText').value = '';
  document.getElementById('outputText').value = '';
  document.getElementById('keyInput').value = '';
}
