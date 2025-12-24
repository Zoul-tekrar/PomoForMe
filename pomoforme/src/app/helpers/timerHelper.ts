export function toTimeFromSeconds(seconds: number){
    const absMins = Math.floor(seconds / 60);
    const secondsRemainder = seconds % 60;
    return {absMins, secondsRemainder};
}