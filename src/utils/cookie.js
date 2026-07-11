export function getDataFromCookie(key) {
  try {
    return document.cookie
      .split(";")
      .find((i) => i.split("=")[0] === key)
      .split("=")[1];
  } catch (err) {
    return null;
  }
}
