import fs from "fs";
import readline from "readline";

export async function compareFiles(file1, file2) {
    if (!fs.existsSync(file1) || !fs.existsSync(file1)) {
        return false;
    }

    const fileStream1 = fs.createReadStream(file1);
    const fileStream2 = fs.createReadStream(file2);

    const rl1 = readline.createInterface({
        input: fileStream1,
        crlfDelay: Infinity
    });

    const rl2 = readline.createInterface({
        input: fileStream2,
        crlfDelay: Infinity
    });

    const rl1Iterator = rl1[Symbol.asyncIterator]();
    const rl2Iterator = rl2[Symbol.asyncIterator]();

    while (true) {
        const [result1, result2] = await Promise.all([rl1Iterator.next(), rl2Iterator.next()]);

        if (result1.done && result2.done) {
            return true;
        }

        const line1 = result1.value;
        const line2 = result2.value;

        if (line1 !== line2) {
            return false;
        }
    }
}
