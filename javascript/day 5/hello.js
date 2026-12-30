const message = "   hello javascript   ";
const trimmedMessage = message.trim();
const capitalizedMessage =
  trimmedMessage.charAt(0).toUpperCase() + trimmedMessage.slice(1);

console.log(capitalizedMessage);