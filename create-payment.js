export default async function handler(req, res) {
  const accessToken = process.env.MP_ACCESS_TOKEN;

  const response = await fetch("https://api.mercadopago.com/v1/payments", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      transaction_amount: 9,
      description: "Resultado do Temperamento",
      payment_method_id: "pix",
      payer: { email: "teste@test.com" }
    })
  });

  const data = await response.json();
  res.status(200).json(data);
}
