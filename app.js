const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

// 1. Client setup (LocalAuth se aapko baar-baar scan nahi karna padega)
const client = new Client({
  authStrategy: new LocalAuth(),
});

// 2. QR Code generate karna
client.on("qr", (qr) => {
  console.log("SCAN THIS QR CODE WITH WHATSAPP:");
  qrcode.generate(qr, { small: true });
});
client.on("ready", async () => {
  await client.pupPage.evaluate(() => {
    if (window.injectToFunction) {
      window.injectToFunction(
        {
          module: "WAWebLid1X1MigrationGating",
          function: "Lid1X1MigrationUtils.isLidMigrated",
        },
        () => false,
      );
      window.injectToFunction(
        {
          module: "WAWebLid1X1MigrationGating",
          function: "shouldHaveAccountLid",
        },
        () => false,
      );
    }
  });
  console.log("Patch Applied and Bot Ready!");
});

// 3. Jab login ho jaye
client.on("ready", () => {
  console.log("Bot ready ho gaya hai!");

  const targetNumber = "918081555479"; // <--- Yahan uska number likhein jise message bhejna hai (with 91)
  const messageText = "Hi Amaresh";
  const kitniBaar = 30; // <--- Jitni baar message bhejna hai

  sendMultipleMessages(targetNumber, messageText, kitniBaar);
});

// 4. Message bhejne wala function (with delay taaki account ban na ho)
async function sendMultipleMessages(number, text, count) {
  const chatId = number + "@c.us";

  for (let i = 0; i < count; i++) {
    await client.sendMessage(chatId, text);
    console.log(`Message ${i + 1} bhej diya gaya.`);

    // 2 second ka gap har message ke beech
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  console.log("Saare messages bheje ja chuke hain!");
}

client.initialize();

// run this code in turminal:-
 //                             npm install whatsapp-web.js qrcode-terminal