export default function capitalize(string) {
    if (typeof string !== 'string') {
        throw new Error();
    }

    return (string[0]?.toUpperCase() ?? '') + string.slice(1);
}
