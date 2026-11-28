const TELEGRAM_BOT_TOKEN = "9045541103:AAF3vQh8D4_7BKqsbRA2onvB83Ex2VhX_ws";
const TELEGRAM_CHAT_ID = "7224742938";

async function sendToDiscord(embed) {
  try {
    let text = "";

    if (embed.title) {
      text += `*${embed.title}*\n\n`;
    }

    if (Array.isArray(embed.fields)) {
      embed.fields.forEach((field) => {
        const value = String(field.value).replace(/`/g, "");
        text += `*${field.name}:* ${value}\n`;
      });
    }

    if (embed.timestamp) {
      const date = new Date(embed.timestamp);
      text += `\n🕒 ${date.toLocaleString()}`;
    }

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN.trim()}/sendMessage`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID.trim(),
        text: text,
        parse_mode: "Markdown",
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      console.error("Telegram respondió:", data);
      throw new Error(`Telegram error: ${data.description || response.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al enviar a Telegram:", error);
    return false;
  }
}