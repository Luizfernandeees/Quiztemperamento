export default async function handler(req, res) {
  const accessToken = process.env.MP_ACCESS_TOKEN;
  const id = req.query.id;

  const response = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
    headers: {
      "Authorization": `Bearer ${accessToken}`
    }
  });

  const data = await response.json();

  res.status(200).json({
    status: data.status
  });
}
