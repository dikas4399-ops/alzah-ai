
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Metode tidak diizinkan"
    });
  }

  const pesan = req.body?.message;

  if (!pesan) {
    return res.status(400).json({
      error: "Pesan kosong"
    });
  }

  return res.status(200).json({
    reply: "Halo! ALZAH AI sudah terhubung. Pesan kamu: " + pesan
  });
}
