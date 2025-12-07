function generateCounting() {
    let output = "a. Counting: ";
    for (let i = 1; i <= 15; i++) {
        output += i;
        if (i < 15) {
            output += ", ";
        }
    }
    console.log(output);
}

function generateReverseCounting() {
    let output = "b. Reverse counting: ";
    for (let i = 10; i >= 1; i--) {
        output += i;
        if (i > 1) {
            output += ", ";
        }
    }
    console.log(output);
}

function generateEven() {
    let output = "c. Even: ";
    for (let i = 0; i <= 20; i += 2) {
        output += i;
        if (i < 20) {
            output += ", ";
        }
    }
    console.log(output);
}

function generateOdd() {
  let output = "d. Odd: ";
  for (let i = 1; i <= 19; i += 2) {
    output += i;
    if (i < 19) {
      output += ", ";
    }
  }
  console.log(output);
}

function generateKSeries() {
  let output = "e. Series: ";
  for (let i = 1; i <= 10; i++) {
    const value = i * 2;
    output += value + "k";
    if (i < 10) {
      output += ", ";
    }
  }
  console.log(output);
}

generateCounting();
generateReverseCounting();
generateEven();
generateOdd();
generateKSeries();
