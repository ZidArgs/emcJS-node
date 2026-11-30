import fs from "fs";
import {compareFiles} from "./CompareFiles.js";

export async function copyChanged(src, dest, filter) {
    if (typeof filter !== "function") {
        filter = null;
    }

    return new Promise((resolve, reject) => {
        if (!fs.existsSync(src)) {
            return resolve(false);
        }

        const copyOptions = {
            force: true,
            recursive: true,
            dereference: true,
            filter: (src, dest) => {
                if (!fs.existsSync(src)) {
                    return false;
                }
                if (!fs.existsSync(dest)) {
                    return true;
                }
                const srcStats = fs.lstatSync(src);
                if (srcStats.isFile()) {
                    return !compareFiles(src, dest);
                }
                if (filter) {
                    return filter(src, dest);
                }
                return true;
            }
        };

        fs.cp(src, dest, copyOptions, (err) => {
            if (err) {
                reject(err);
            } else {
                resolve(true);
            }
        });
    });
}
