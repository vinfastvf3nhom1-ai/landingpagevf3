import express from "express";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";

try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const app = express();
const port = Number(process.env.PORT || (process.env.NODE_ENV === "production" ? 3000 : 3001));
const rootDir = path.dirname(fileURLToPath(import.meta.url));
const allowedTypes = new Set(["consultation", "maintenance", "newsletter"]);
const subjects = {
  consultation: "Yêu cầu tư vấn VF 3",
  maintenance: "Yêu cầu đặt lịch bảo dưỡng VF 3",
  newsletter: "Đăng ký nhận tin VinFast GO",
};

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.post("/api/leads", async (req, res) => {
  const { type, name, phone, email, service, preferredDate, note } = req.body ?? {};

  if (!allowedTypes.has(type)) {
    return res.status(400).json({ error: "Loại yêu cầu không hợp lệ." });
  }
  if (type === "newsletter") {
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ error: "Vui lòng nhập địa chỉ email hợp lệ." });
    }
  } else {
    if (typeof name !== "string" || !name.trim() || name.length > 120) {
      return res.status(400).json({ error: "Vui lòng nhập họ tên hợp lệ." });
    }
    if (typeof phone !== "string" || !/^\+?[0-9]{9,12}$/.test(phone)) {
      return res.status(400).json({ error: "Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại." });
    }
  }

  const host = process.env.MAIL_HOST;
  const portNumber = Number(process.env.MAIL_PORT || 587);
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  const recipient = process.env.MAIL_TO;
  const fromName = (process.env.MAIL_FROM_NAME || "Website").replace(/[\r\n"<>]/g, "").trim();
  if (!host || !user || !pass || !recipient || !Number.isInteger(portNumber)) {
    console.error("SMTP configuration is incomplete.");
    return res.status(503).json({ error: "Máy chủ gửi thư chưa được cấu hình." });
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
      port: portNumber,
      secure: portNumber === 465,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: { name: fromName || "Website", address: user },
      to: recipient,
      subject: `VinFast GO - ${subjects[type]}`,
      text: `${lines.join("\n")}\nThời gian gửi: ${new Date().toISOString()}`,
    });
    return res.json({ success: true });
  } catch (error) {
    console.error("SMTP delivery failed:", error.message);
    return res.status(502).json({ error: "Gửi email chưa thành công. Vui lòng thử lại sau." });
  }
});

function cleanField(value) {
  return typeof value === "string" ? value.trim().slice(0, 2000).replace(/[\r\n]+/g, " ") : "";
}

if (process.env.NODE_ENV !== "production") {
  app.get("/health", (_req, res) => res.json({ ok: true }));
} else {
  const distDir = path.join(rootDir, "dist");
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api/")) {
      return res.sendFile(path.join(distDir, "index.html"));
    }
    return next();
  });
}

app.listen(port, () => console.log(`Mail API listening on port ${port}`));
