
const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const input = display.value.replace(/\s/g, "");
        let pos = 0;

        function parseExpression() {
            let value = parseTerm();

            while (input[pos] === "+" || input[pos] === "-") {
                const op = input[pos++];
                const right = parseTerm();
                value = op === "+" ? value + right : value - right;
            }
            return value;
        }

        function parseTerm() {
            let value = parseFactor();

            while (["*", "/", "%"].includes(input[pos])) {
                const op = input[pos++];
                const right = parseFactor();

                if ((op === "/" || op === "%") && right === 0) {
                    throw new Error();
                }

                if (op === "*") value *= right;
                if (op === "/") value /= right;
                if (op === "%") value %= right;
            }
            return value;
        }

        function parseFactor() {
            if (input[pos] === "-" || input[pos] === "+") {
                const sign = input[pos++];
                const value = parseFactor();
                return sign === "-" ? -value : value;
            }

            const start = pos;
            while (/[0-9.]/.test(input[pos] || "")) {
                pos++;
            }

            if (start === pos) throw new Error();

            const number = Number(input.slice(start, pos));
            if (!Number.isFinite(number)) throw new Error();

            return number;
        }

        if (!input) throw new Error();

        const result = parseExpression();

        if (pos !== input.length || !Number.isFinite(result)) {
            throw new Error();
        }

        display.value = String(result);

    } catch (error) {
        display.value = "Error";
    }
}
