import {
    LOWER,
    MAX_VALUE_LENGTH,
    MAX_VALUE_SYMBOLS,
    MIN_VALUE_LENGTH,
    MIN_VALUE_SYMBOLS,
    NUMS,
    SYM,
    UPPER
} from "@/lib/constans";


export const getInfoFromFormPassword = (length:number, numbers:boolean, uppercase:boolean, symbols:number)=>{

    if(length <= MIN_VALUE_LENGTH  || length > MAX_VALUE_LENGTH) throw new Error(`Length must be ${MIN_VALUE_LENGTH} < Your Password < ${MAX_VALUE_LENGTH}`);
    if(symbols < MIN_VALUE_SYMBOLS  || symbols > MAX_VALUE_SYMBOLS || symbols >= length) throw new Error(`Symbols must be ${MIN_VALUE_SYMBOLS} < Your Password  < ${MAX_VALUE_SYMBOLS} and Your Password < length`);

    return {
        length,
        numbers,
        uppercase,
        symbols,
    }
}



export const createPassword = (results : {length:number, numbers:boolean, uppercase:boolean, symbols:number})=>{
    let pool = LOWER;
    if (results.uppercase) pool += UPPER;
    if (results.numbers) pool += NUMS;
    const result: string[] = [];

    if(results.symbols !== 0 ){
        for (let i = 0; i < results.symbols; i++) {
            const randIndex = Math.floor(Math.random() * SYM.length);
            result.push(SYM[randIndex]);
        }
    }

    // ✅ Step 2: fill rest
    for (let i = result.length; i < results.length; i++) {
        const randIndex = Math.floor(Math.random() * pool.length);
        result.push(pool[randIndex]);
    }

    // ✅ Step 3: shuffle (important!)
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result.join("");
}
