import { readFile } from "fs/promises";

/**
 * Helper opcional para enviar un video a Telegram desde Node.js.
 *
 * Nota: el envío principal ya lo hace el workflow de GitHub Actions
 * (.github/workflows/main.yml) usando los secrets TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID.
 * Este archivo solo sirve si quieres enviar videos desde un script local.
 */
export async function enviarVideoATelegram(args: {
  botToken: string;
  chatId: string | number;
  videoPath: string;
  caption?: string;
}): Promise<unknown> {
  const { botToken, chatId, videoPath, caption } = args;

  const buffer = await readFile(videoPath);

  const form = new FormData();
  form.append("chat_id", String(chatId));
  form.append("video", new Blob([buffer]), "video.mp4");
  if (caption) {
    form.append("caption", caption);
  }

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendVideo`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const texto = await res.text();
    throw new Error(`Telegram error ${res.status}: ${texto}`);
  }

  return res.json();
}
