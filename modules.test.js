test("should take a string and return it with the first character capitalized.", () => {
    expect(capitalize("example")).toBe("Example");
});

function capitalize(string) {
    const capitalizedStr = string.charAt(0).toUpperCase() + string.slice(1);
    return capitalizedStr;
}

test("should take a string and return it reversed", () => {
    expect(reverseString("example")).toBe("elpmaxe");
});

function reverseString(string) {
    return string.split("").reverse().join("");
}

test("should take two numbers and return their sum", () => {
    expect(calculator.add(1, 3)).toEqual(4);
});
test("should take two numbers and return their difference", () => {
    expect(calculator.sub(3, 1)).toEqual(2);
});
test("should take two numbers and return their product", () => {
    expect(calculator.mul(2, 3)).toEqual(6);
});
test("should take two numbers and return their quotient", () => {
    expect(calculator.div(4, 2)).toEqual(2);
});

const calculator = (() => {
    function add(a, b) {
        return a + b;
    }
    function sub(a, b) {
        return a - b;
    }
    function mul(a, b) {
        return a * b;
    }
    function div(a, b) {
        return a / b;
    }
    return { add, sub, mul, div };
})();

test("should shift lowercase letters and wrap from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("abc", 1)).toBe("bcd");
    expect(caesarCipher("z", 1)).toBe("a");
});

test("should preserve case for uppercase and lowercase letters", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
    expect(caesarCipher("AbCz", 2)).toBe("CdEb");
    expect(caesarCipher("ZzYy", 1)).toBe("AaZz");
});

test("should leave punctuation, spaces, and non-alphabetical characters unchanged", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
    expect(caesarCipher("123! abc?", 4)).toBe("123! efg?");
    expect(caesarCipher("Test: 1, 2, 3.", 5)).toBe("Yjxy: 1, 2, 3.");
});

test("should handle negative shift values", () => {
    expect(caesarCipher("abc", -1)).toBe("zab");
    expect(caesarCipher("AbC", -2)).toBe("YzA");
    expect(caesarCipher("Hello, World!", -3)).toBe("Ebiil, Tloia!");
});

test("should handle shift values greater than 26", () => {
    expect(caesarCipher("abc", 29)).toBe("def");
    expect(caesarCipher("xyz", 52)).toBe("xyz");
    expect(caesarCipher("Hello", 78)).toBe("Hello");
});

function caesarCipher(str, shift) {
    function shiftChar(char, shift) {
        const isUpper = char >= "A" && char <= "Z";
        const isLower = char >= "a" && char <= "z";
        if (!isUpper && !isLower) return char;

        const base = isUpper ? "A".charCodeAt(0) : "a".charCodeAt(0);
        // Normalize shift to be within 0-25
        const normalizedShift = ((shift % 26) + 26) % 26;
        const charCode = char.charCodeAt(0) - base;
        const shiftedCode = (charCode + normalizedShift) % 26;
        return String.fromCharCode(base + shiftedCode);
    }

    return str
        .split("")
        .map((char) => shiftChar(char, shift))
        .join("");
}

test("analyzeArray returns correct average, min, max, and length", () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6,
    });
});

function analyzeArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Input must be a non-empty array");
    }
    const sum = arr.reduce((acc, val) => acc + val, 0);
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return {
        average: sum / arr.length,
        min,
        max,
        length: arr.length,
    };
}
