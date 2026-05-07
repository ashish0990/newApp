
export const sanitizeAmount = (text: string): string => {

    let cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');

    if (parts.length > 2) {
        cleaned = parts[0] + '.' + parts[1];
    }
    if (parts[1]) {
        cleaned = parts[0] + '.' + parts[1].slice(0, 2)
    }
    if (cleaned.startsWith('.')) {
        cleaned = '0' + cleaned
    }

    return cleaned
}

export const formattedAmount = (value: string | number, prefix: string = '$'): string => {

    if (value === '' || value === null || value === undefined) return ''

    const stringValue = String(value);

    const [intPart, decimalPart] = stringValue.split('.');

    const formattedInt = Number(intPart || 0).toLocaleString('en-US')


    return decimalPart != undefined ? `${prefix} ${formattedInt}.${decimalPart}` : `${prefix} ${formattedInt}`;

}