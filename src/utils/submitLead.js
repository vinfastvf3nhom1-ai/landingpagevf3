export async function submitLead(type, fields) {
  let response;
  try {
    response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...fields }),
    });
  } catch {
    throw new Error("Không kết nối được máy chủ gửi thư. Vui lòng thử lại sau.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Chưa gửi được yêu cầu. Vui lòng thử lại sau.");
  }
}
