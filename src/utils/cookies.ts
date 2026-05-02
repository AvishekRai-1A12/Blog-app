export function setCookie(name: string, value: string, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString()
  document.cookie = `${name}=${encodeURIComponent(value)}; Expires=${expires}; Path=/` 
}

export function getCookie(name: string) {
  return document.cookie.split('; ').reduce((acc, cur) => {
    const [k, v] = cur.split('=')
    return k === name ? decodeURIComponent(v || '') : acc
  }, '')
}

export function deleteCookie(name: string) {
  document.cookie = `${name}=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/`
}