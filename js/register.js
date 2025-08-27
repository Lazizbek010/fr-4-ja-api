async function register() {
  const req = await fetch("https://reqres.in/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // JSON yuborayotganimizni bildiradi
    },
    body: JSON.stringify({
      username: "JOHNNNN",
      email: "johnnn@gmail.com",
      password: "12345", // API talab qilgan password
    }),
  });

  const res = await req.json(); // Javobni JSON formatida olish
  console.log(res);
}

