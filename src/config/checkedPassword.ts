import { BAN_LIST_PASSWORD, REPEAT_ELEMENT } from "@/config/constans";
import { LOWER, NUMS, SYM, UPPER } from "@/lib/constans";

const counterElements = (password: string) => {
    const map = new Map<string, number>();
    for (let i = 0; i < password.length; i++) {
        const el = password[i];
        const count = (map.get(el) || 0) + 1;
        if (count >= REPEAT_ELEMENT) return true;
        map.set(el, count);
    }
    return false;
};

const validatePassword = (password: string): number => {
    let rating = 0;

    const checks = [LOWER, UPPER, NUMS, SYM];
    const weights = [1, 1, 2, 2]; // символы и цифры важнее

    for (let idx = 0; idx < checks.length; idx++) {
        const set = checks[idx];
        if ([...password].some(ch => set.includes(ch))) {
            rating += weights[idx];
        }
    }

    return rating;
};

export const assessPassword = (password: string) => {
    if (password.length < 8) return 1;
    if (BAN_LIST_PASSWORD.includes(password.toLowerCase())) return 1;

    let rating = 0;

    if (password.length < 11) rating += 2;
    else if (password.length <= 15) rating += 3;
    else rating += 4;

    if (counterElements(password)) rating -= 2;

    rating += validatePassword(password);

    if (rating < 1) return 1;
    if (rating > 10) return 10;

    return rating;
};
