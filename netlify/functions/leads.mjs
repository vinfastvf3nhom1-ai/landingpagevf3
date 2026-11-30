import nodemailer from "nodemailer";

const subjects = {
  consultation: "Yêu cầu tư vấn VF 3",
  maintenance: "Yêu cầu đặt lịch bảo dưỡng VF 3",
  newsletter: "Đăng ký nhận tin VinFast GO",
};

export default async function leads(request) {
  if (request.method !== "POST") {
    return json({ error: "Phương thức không được hỗ trợ." }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Dữ liệu gửi lên chưa hợp lệ." }, 400);
  }

  const { type, name, phone, email, service, preferredDate, note } = body ?? {};
  if (!Object.hasOwn(subjects, type)) {
    return json({ error: "Loại yêu cầu không hợp lệ." }, 400);
  }

  if (type === "newsletter") {
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return json({ error: "Vui lòng nhập địa chỉ email hợp lệ." }, 400);
    }
  } else {
    if (typeof name !== "string" || !name.trim() || name.length > 120) {
      return json({ error: "Vui lòng nhập họ tên hợp lệ." }, 400);
    }
    if (typeof phone !== "string" || !/^\+?[0-9]{9,12}$/.test(phone)) {
      return json({ error: "Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại." }, 400);
    }
  }

  const host = process.env.MAIL_HOST;
  const port = Number(process.env.MAIL_PORT || 587);
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  const recipient = process.env.MAIL_TO;
  const fromName = (process.env.MAIL_FROM_NAME || "Website").replace(/[\r\n"<>]/g, "").trim();
  if (!host || !user || !pass || !recipient || !Number.isInteger(port)) {
    console.error("SMTP configuration is incomplete.");
    return json({ error: "Máy chủ gửi thư chưa được cấu hình." }, 503);
  }

  const lines = type === "newsletter"
    ? [`Email đăng ký: ${email.trim()}`]
    : [
        `Họ tên: ${name.trim()}`,
        `Số điện thoại: ${phone}`,
        ...(type === "maintenance" ? [
          `Hạng mục: ${cleanField(service) || "Chưa chọn"}`,
          `Ngày mong muốn: ${cleanField(preferredDate) || "Chưa chọn"}`,
          `Mô tả: ${cleanField(note) || "Không có"}`,
        ] : []),
      ];

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await transporter.sendMail({
      from: { name: fromName || "Website", address: user },
      to: recipient,
      subject: `VinFast GO - ${subjects[type]}`,
      text: `${lines.join("\n")}\nThời gian gửi: ${new Date().toISOString()}`,
    });
    return json({ success: true });
  } catch (error) {
    console.error("SMTP delivery failed:", error.message);
    return json({ error: "Gửi email chưa thành công. Vui lòng thử lại sau." }, 502);
  }
}

export const config = {
  path: "/api/leads",
  method: "POST",
};

function cleanField(value) {
  return typeof value === "string" ? value.trim().slice(0, 2000).replace(/[\r\n]+/g, " ") : "";
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
